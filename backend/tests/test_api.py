import os
import tempfile
from fastapi.testclient import TestClient

fd, path = tempfile.mkstemp(suffix=".db")
os.close(fd)
os.environ["DATABASE_PATH"] = path
os.environ["ADMIN_API_KEY"] = "test-secret"

from main import app, init_db, db

init_db()
client = TestClient(app)
HEADERS = {"X-Admin-Key": "test-secret"}

def setup_function():
    with db() as conn:
        conn.execute("DELETE FROM order_items")
        conn.execute("DELETE FROM orders")
        conn.execute("DELETE FROM products")
        conn.execute("""INSERT INTO products(id,name,category,product_type,price_paise,unit,stock,is_active,created_at)
        VALUES('p1','Layer Feed','Poultry','Nutrition',12500,'25 kg bag',10,1,'2026-01-01')""")

def test_public_catalog_hides_inactive_products():
    assert len(client.get("/products").json()) == 1
    assert client.get("/admin/products").status_code == 401

def test_order_reduces_stock_and_uses_server_price():
    response = client.post("/orders", json={
        "customer_name":"Test Customer","phone":"9876543210","address":"Test address, Chennai",
        "items":[{"product_id":"p1","quantity":2}]
    })
    assert response.status_code == 201
    assert response.json()["total"] == 250
    assert client.get("/admin/products", headers=HEADERS).json()[0]["stock"] == 8

def test_order_rejects_insufficient_stock():
    response = client.post("/orders", json={
        "customer_name":"Test Customer","phone":"9876543210","address":"Test address, Chennai",
        "items":[{"product_id":"p1","quantity":99}]
    })
    assert response.status_code == 409

def test_cancelled_order_restores_stock():
    order = client.post("/orders", json={
        "customer_name":"Test Customer","phone":"9876543210","address":"Test address, Chennai",
        "items":[{"product_id":"p1","quantity":3}]
    }).json()
    response = client.patch(f"/admin/orders/{order['id']}/status", headers=HEADERS, json={"status":"cancelled"})
    assert response.status_code == 200
    assert client.get("/admin/products", headers=HEADERS).json()[0]["stock"] == 10
