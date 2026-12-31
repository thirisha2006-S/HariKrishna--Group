import os
import re
import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from typing import Optional

import psycopg2
from psycopg2.extras import DictCursor
from fastapi import Depends, FastAPI, Header, HTTPException, Query
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

DATABASE_URL = os.getenv("DATABASE_URL", "").strip()
DB_PATH = os.getenv("DATABASE_PATH", os.path.join(os.path.dirname(__file__), "store.db"))
USE_POSTGRES = DATABASE_URL.startswith(("postgres://", "postgresql://"))
ADMIN_API_KEY = os.getenv("ADMIN_API_KEY", "")
app = FastAPI(title="Hare Krishna Group API", version="1.1.0", description="Catalogue, inventory and order-request API.")

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "*").split(","),
    allow_credentials=False,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Content-Type", "X-Admin-Key"],
)


class PostgresConnection:
    """Small compatibility layer so the existing parameterized SQL works on PostgreSQL."""
    def __init__(self, connection):
        self.connection = connection

    def execute(self, sql, params=()):
        cursor = self.connection.cursor()
        cursor.execute(sql.replace("?", "%s"), params)
        return cursor

    def executescript(self, script):
        cursor = self.connection.cursor()
        for statement in script.split(";"):
            if statement.strip():
                cursor.execute(statement)
        return cursor

    def commit(self):
        self.connection.commit()

    def rollback(self):
        self.connection.rollback()

    def close(self):
        self.connection.close()


@contextmanager
def db():
    if USE_POSTGRES:
        raw = psycopg2.connect(DATABASE_URL, sslmode="require", cursor_factory=DictCursor, connect_timeout=15)
        conn = PostgresConnection(raw)
    else:
        conn = sqlite3.connect(DB_PATH, timeout=15)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON")
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def init_db():
    if USE_POSTGRES:
        schema = """
        CREATE TABLE IF NOT EXISTS products (
          id TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL,
          product_type TEXT NOT NULL DEFAULT 'General', price_paise BIGINT NOT NULL CHECK(price_paise >= 0),
          unit TEXT NOT NULL DEFAULT 'Each', description TEXT NOT NULL DEFAULT '',
          image_url TEXT NOT NULL DEFAULT '', stock INTEGER NOT NULL DEFAULT 0 CHECK(stock >= 0),
          is_active BOOLEAN NOT NULL DEFAULT FALSE, created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS orders (
          id BIGSERIAL PRIMARY KEY, customer_name TEXT NOT NULL,
          phone TEXT NOT NULL, address TEXT NOT NULL, notes TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'pending', total_paise BIGINT NOT NULL,
          created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS order_items (
          id BIGSERIAL PRIMARY KEY, order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
          product_id TEXT NOT NULL REFERENCES products(id), product_name TEXT NOT NULL,
          quantity INTEGER NOT NULL CHECK(quantity > 0), unit_price_paise BIGINT NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
        CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active, category);
        """
    else:
        schema = """
        CREATE TABLE IF NOT EXISTS products (
          id TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL,
          product_type TEXT NOT NULL DEFAULT 'General', price_paise INTEGER NOT NULL CHECK(price_paise >= 0),
          unit TEXT NOT NULL DEFAULT 'Each', description TEXT NOT NULL DEFAULT '',
          image_url TEXT NOT NULL DEFAULT '', stock INTEGER NOT NULL DEFAULT 0 CHECK(stock >= 0),
          is_active INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS orders (
          id INTEGER PRIMARY KEY AUTOINCREMENT, customer_name TEXT NOT NULL,
          phone TEXT NOT NULL, address TEXT NOT NULL, notes TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'pending', total_paise INTEGER NOT NULL,
          created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS order_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT, order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
          product_id TEXT NOT NULL REFERENCES products(id), product_name TEXT NOT NULL,
          quantity INTEGER NOT NULL CHECK(quantity > 0), unit_price_paise INTEGER NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
        CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active, category);
        """
    with db() as conn:
        conn.executescript(schema)


@app.on_event("startup")
def startup():
    init_db()


class ProductIn(BaseModel):
    id: str = Field(min_length=2, max_length=40, pattern=r"^[a-zA-Z0-9_-]+$")
    name: str = Field(min_length=2, max_length=120)
    category: str = Field(min_length=2, max_length=60)
    product_type: str = Field(default="General", max_length=60)
    price: float = Field(ge=0, le=10000000)
    unit: str = Field(default="Each", max_length=60)
    description: str = Field(default="", max_length=2000)
    image_url: str = Field(default="", max_length=1000)
    stock: int = Field(default=0, ge=0, le=1000000)
    is_active: bool = False


class ProductPatch(BaseModel):
    name: Optional[str] = Field(default=None, min_length=2, max_length=120)
    category: Optional[str] = Field(default=None, min_length=2, max_length=60)
    product_type: Optional[str] = Field(default=None, max_length=60)
    price: Optional[float] = Field(default=None, ge=0, le=10000000)
    unit: Optional[str] = Field(default=None, max_length=60)
    description: Optional[str] = Field(default=None, max_length=2000)
    image_url: Optional[str] = Field(default=None, max_length=1000)
    stock: Optional[int] = Field(default=None, ge=0, le=1000000)
    is_active: Optional[bool] = None


class OrderLine(BaseModel):
    product_id: str
    quantity: int = Field(gt=0, le=1000)


class OrderIn(BaseModel):
    customer_name: str = Field(min_length=2, max_length=120)
    phone: str = Field(pattern=r"^[0-9+() -]{8,20}$")
    address: str = Field(min_length=5, max_length=1000)
    notes: str = Field(default="", max_length=1000)
    items: list[OrderLine] = Field(min_length=1, max_length=50)


class StatusIn(BaseModel):
    status: str = Field(pattern=r"^(pending|confirmed|packed|dispatched|completed|cancelled)$")


def admin(x_admin_key: Optional[str] = Header(default=None)):
    if not ADMIN_API_KEY or x_admin_key != ADMIN_API_KEY:
        raise HTTPException(status_code=401, detail="A valid admin API key is required.")


def product_out(row):
    d = dict(row)
    d["price"] = d.pop("price_paise") / 100
    d["is_active"] = bool(d["is_active"])
    return d


@app.get("/admin", include_in_schema=False)
def admin_dashboard():
    return FileResponse(os.path.join(os.path.dirname(__file__), "admin.html"))


@app.get("/health")
def health():
    return {"status": "ok", "service": "hare-krishna-group-api", "database": "postgresql" if USE_POSTGRES else "sqlite"}


@app.get("/products")
def list_products(category: Optional[str] = None, search: Optional[str] = Query(default=None, max_length=100)):
    sql = "SELECT * FROM products WHERE is_active = TRUE"
    args = []
    if category and category.lower() != "all":
        sql += " AND lower(category) = lower(?)"
        args.append(category)
    if search:
        sql += " AND (name LIKE ? OR category LIKE ? OR product_type LIKE ?)"
        term = f"%{search}%"
        args.extend([term, term, term])
    sql += " ORDER BY category, name"
    with db() as conn:
        return [product_out(r) for r in conn.execute(sql, args).fetchall()]


@app.get("/products/{product_id}")
def get_product(product_id: str):
    with db() as conn:
        row = conn.execute("SELECT * FROM products WHERE id=? AND is_active=TRUE", (product_id,)).fetchone()
    if not row:
        raise HTTPException(404, "Product not found")
    return product_out(row)


@app.post("/orders", status_code=201)
def create_order(payload: OrderIn):
    with db() as conn:
        total = 0
        selected = []
        requested = {}
        for line in payload.items:
            requested[line.product_id] = requested.get(line.product_id, 0) + line.quantity
        for product_id, quantity in requested.items():
            lock = " FOR UPDATE" if USE_POSTGRES else ""
            row = conn.execute("SELECT * FROM products WHERE id=? AND is_active=TRUE" + lock, (product_id,)).fetchone()
            if not row:
                raise HTTPException(404, f"Product {product_id} is unavailable")
            if row["stock"] < quantity:
                raise HTTPException(409, f"Insufficient stock for {row['name']}")
            total += row["price_paise"] * quantity
            selected.append((row, quantity))
        now = datetime.now(timezone.utc).isoformat()
        cur = conn.execute(
            "INSERT INTO orders(customer_name,phone,address,notes,total_paise,created_at) VALUES(?,?,?,?,?,?) RETURNING id",
            (payload.customer_name.strip(), payload.phone.strip(), payload.address.strip(), payload.notes.strip(), total, now))
        order_id = cur.fetchone()["id"]
        for row, qty in selected:
            conn.execute("UPDATE products SET stock=stock-? WHERE id=? AND stock>=?", (qty, row["id"], qty))
            conn.execute("INSERT INTO order_items(order_id,product_id,product_name,quantity,unit_price_paise) VALUES(?,?,?,?,?)",
                         (order_id, row["id"], row["name"], qty, row["price_paise"]))
        return {"id": order_id, "status": "pending", "total": total / 100, "message": "Order request received. The team will contact you to confirm."}


@app.get("/admin/products", dependencies=[Depends(admin)])
def admin_products():
    with db() as conn:
        return [product_out(r) for r in conn.execute("SELECT * FROM products ORDER BY created_at DESC").fetchall()]


@app.post("/admin/products", status_code=201, dependencies=[Depends(admin)])
def validate_publishable(values):
    if not values.get("is_active", False):
        return
    required = {
        "name": "product name",
        "category": "category",
        "unit": "pack size or unit",
        "description": "verified description",
        "image_url": "approved product image URL",
    }
    missing = [label for key, label in required.items() if not str(values.get(key, "")).strip()]
    if values.get("price", 0) <= 0:
        missing.append("verified selling price greater than zero")
    if values.get("stock", 0) <= 0:
        missing.append("positive stock quantity")
    if missing:
        raise HTTPException(422, "Cannot publish product. Add: " + ", ".join(missing) + ".")


@app.post("/admin/products", status_code=201, dependencies=[Depends(admin)])\ndef add_product(payload: ProductIn):
    validate_publishable(payload.model_dump())
    try:
        with db() as conn:
            conn.execute("""INSERT INTO products(id,name,category,product_type,price_paise,unit,description,image_url,stock,is_active,created_at)
            VALUES(?,?,?,?,?,?,?,?,?,?,?)""",
            (payload.id,payload.name,payload.category,payload.product_type,round(payload.price*100),payload.unit,
             payload.description,payload.image_url,payload.stock,payload.is_active,datetime.now(timezone.utc).isoformat()))
            row = conn.execute("SELECT * FROM products WHERE id=?", (payload.id,)).fetchone()
            return product_out(row)
    except (sqlite3.IntegrityError, psycopg2.IntegrityError):
        raise HTTPException(409, "Product ID already exists")


@app.patch("/admin/products/{product_id}", dependencies=[Depends(admin)])
def edit_product(product_id: str, payload: ProductPatch):
    values = payload.model_dump(exclude_unset=True)
    if not values:
        raise HTTPException(400, "No changes supplied")
    with db() as conn:
        current = conn.execute("SELECT * FROM products WHERE id=?", (product_id,)).fetchone()
        if not current:
            raise HTTPException(404, "Product not found")
        merged = dict(current)
        merged.update(values)
        validate_publishable({
            "name": merged["name"], "category": merged["category"],
            "unit": merged["unit"], "description": merged["description"],
            "image_url": merged["image_url"], "price": values.get("price", merged["price_paise"] / 100),
            "stock": merged["stock"], "is_active": merged["is_active"],
        })
        if "price" in values:
            values["price_paise"] = round(values.pop("price") * 100)
        columns = ", ".join(f"{key}=?" for key in values)
        conn.execute(f"UPDATE products SET {columns} WHERE id=?", (*values.values(), product_id))
        return product_out(conn.execute("SELECT * FROM products WHERE id=?", (product_id,)).fetchone())


@app.get("/admin/orders", dependencies=[Depends(admin)])
def admin_orders(status: Optional[str] = None):
    with db() as conn:
        sql = "SELECT * FROM orders"
        args = []
        if status:
            sql += " WHERE status=?"
            args.append(status)
        orders = conn.execute(sql + " ORDER BY created_at DESC", args).fetchall()
        result = []
        for order in orders:
            item = dict(order)
            item["total"] = item.pop("total_paise") / 100
            item["items"] = [dict(x) for x in conn.execute("SELECT product_id,product_name,quantity,unit_price_paise FROM order_items WHERE order_id=?", (order["id"],)).fetchall()]
            result.append(item)
        return result


@app.patch("/admin/orders/{order_id}/status", dependencies=[Depends(admin)])
def update_order_status(order_id: int, payload: StatusIn):
    with db() as conn:
        row = conn.execute("SELECT status FROM orders WHERE id=?", (order_id,)).fetchone()
        if not row:
            raise HTTPException(404, "Order not found")
        if row["status"] == "cancelled" and payload.status != "cancelled":
            raise HTTPException(409, "Cancelled orders cannot be reopened automatically")
        if payload.status == "cancelled" and row["status"] != "cancelled":
            lines = conn.execute("SELECT product_id,quantity FROM order_items WHERE order_id=?", (order_id,)).fetchall()
            for line in lines:
                conn.execute("UPDATE products SET stock=stock+? WHERE id=?", (line["quantity"], line["product_id"]))
        conn.execute("UPDATE orders SET status=? WHERE id=?", (payload.status, order_id))
        return {"id": order_id, "status": payload.status}


@app.get("/admin/summary", dependencies=[Depends(admin)])
def admin_summary():
    with db() as conn:
        return {
            "products": conn.execute("SELECT COUNT(*) FROM products").fetchone()[0],
            "active_products": conn.execute("SELECT COUNT(*) FROM products WHERE is_active=TRUE").fetchone()[0],
            "low_stock": conn.execute("SELECT COUNT(*) FROM products WHERE is_active=TRUE AND stock<=5").fetchone()[0],
            "pending_orders": conn.execute("SELECT COUNT(*) FROM orders WHERE status='pending'").fetchone()[0],
            "total_orders": conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0],
        }
