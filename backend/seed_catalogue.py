"""Import reviewed supplier catalogue candidates as unpublished draft products.

Run from this directory: python seed_catalogue.py
The import deliberately sets price=0, stock=0 and is_active=0. Review every
item and enter client-approved price/stock before publishing.
"""
import csv
import os
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

DB_PATH = Path(os.getenv("DATABASE_PATH", str(Path(__file__).with_name("store.db"))))
CSV_PATH = Path(__file__).with_name("catalogue_seed.csv")

def main():
    if not DB_PATH.exists():
        raise SystemExit("store.db not found. Start the API once to create the database.")
    now = datetime.now(timezone.utc).isoformat()
    conn = sqlite3.connect(DB_PATH)
    try:
        with CSV_PATH.open(newline="", encoding="utf-8") as source:
            rows = csv.DictReader(source)
            inserted = 0
            skipped = 0
            for row in rows:
                cur = conn.execute(
                    """INSERT OR IGNORE INTO products
                    (id,name,category,product_type,price_paise,unit,description,image_url,stock,is_active,created_at)
                    VALUES(?,?,?,?,?,?,?,?,?,?,?)""",
                    (row["id"], row["name"], row["category"], row["product_type"],
                     0, row["unit"], row["description"], row["image_url"], 0, 0, now),
                )
                inserted += cur.rowcount
                skipped += 1 - cur.rowcount
        conn.commit()
        print(f"Draft catalogue import complete: {inserted} inserted, {skipped} already existed.")
        print("All imported products remain unpublished with zero price and stock.")
    finally:
        conn.close()

if __name__ == "__main__":
    main()
