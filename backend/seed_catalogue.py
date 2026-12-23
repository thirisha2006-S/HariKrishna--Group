"""Seed the current client catalogue and deactivate superseded draft/demo products.

Supports the SQLite local database and PostgreSQL when DATABASE_URL is configured.
Historical product rows are retained to protect order history; old products are
made inactive. New/current products remain unpublished with zero price and stock.
"""
import csv
import os
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

DATABASE_URL = os.getenv("DATABASE_URL", "").strip()
DB_PATH = Path(os.getenv("DATABASE_PATH", str(Path(__file__).with_name("store.db"))))
CSV_PATH = Path(__file__).with_name("catalogue_seed.csv")


def main():
    with CSV_PATH.open(newline="", encoding="utf-8") as source:
        rows = list(csv.DictReader(source))
    if not rows:
        raise SystemExit("Catalogue is empty; refusing to deactivate existing products.")

    ids = [row["id"] for row in rows]
    now = datetime.now(timezone.utc).isoformat()

    if DATABASE_URL.startswith(("postgres://", "postgresql://")):
        import psycopg2
        conn = psycopg2.connect(DATABASE_URL, sslmode="require", connect_timeout=15)
        try:
            with conn.cursor() as cur:
                cur.execute("UPDATE products SET is_active = FALSE WHERE NOT (id = ANY(%s))", (ids,))
                for row in rows:
                    cur.execute(
                        """INSERT INTO products
                        (id,name,category,product_type,price_paise,unit,description,image_url,stock,is_active,created_at)
                        VALUES(%s,%s,%s,%s,0,%s,%s,%s,0,FALSE,%s)
                        ON CONFLICT (id) DO UPDATE SET
                          name=EXCLUDED.name, category=EXCLUDED.category,
                          product_type=EXCLUDED.product_type, unit=EXCLUDED.unit,
                          description=EXCLUDED.description""",
                        (row["id"], row["name"], row["category"], row["product_type"],
                         row["unit"], row["description"], row["image_url"], now),
                    )
            conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()
    else:
        if not DB_PATH.exists():
            raise SystemExit("store.db not found. Start the API once to create the database.")
        conn = sqlite3.connect(DB_PATH)
        try:
            placeholders = ",".join("?" for _ in ids)
            conn.execute(
                f"UPDATE products SET is_active = 0 WHERE id NOT IN ({placeholders})",
                ids,
            )
            for row in rows:
                conn.execute(
                    """INSERT INTO products
                    (id,name,category,product_type,price_paise,unit,description,image_url,stock,is_active,created_at)
                    VALUES(?,?,?,?,0,?,?,?,0,0,?)
                    ON CONFLICT(id) DO UPDATE SET
                      name=excluded.name, category=excluded.category,
                      product_type=excluded.product_type, unit=excluded.unit,
                      description=excluded.description""",
                    (row["id"], row["name"], row["category"], row["product_type"],
                     row["unit"], row["description"], row["image_url"], now),
                )
            conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()

    print(f"Catalogue sync complete: {len(rows)} current product records processed.")
    print("Superseded products are inactive; current products remain unpublished at zero price/stock.")


if __name__ == "__main__":
    main()
