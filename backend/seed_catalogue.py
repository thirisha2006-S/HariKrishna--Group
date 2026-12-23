"""Seed the current client catalogue and deactivate superseded draft/demo products.

Run from this directory: python seed_catalogue.py
This operation preserves product rows referenced by historical orders. Products
not in the approved catalogue are set inactive, not physically deleted.
New catalogue rows remain unpublished with zero price and stock until reviewed.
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

    with CSV_PATH.open(newline="", encoding="utf-8") as source:
        rows = list(csv.DictReader(source))

    approved_ids = [row["id"] for row in rows]
    now = datetime.now(timezone.utc).isoformat()
    conn = sqlite3.connect(DB_PATH)
    try:
        placeholders = ",".join("?" for _ in approved_ids)
        conn.execute(
            f"UPDATE products SET is_active = 0 WHERE id NOT IN ({placeholders})",
            approved_ids,
        )
        inserted = 0
        skipped = 0
        for row in rows:
            cur = conn.execute(
                """INSERT OR IGNORE INTO products
                (id,name,category,product_type,price_paise,unit,description,image_url,stock,is_active,created_at)
                VALUES(?,?,?,?,?,?,?,?,?,?,?)""",
                (
                    row["id"], row["name"], row["category"], row["product_type"],
                    0, row["unit"], row["description"], row["image_url"], 0, 0, now,
                ),
            )
            inserted += cur.rowcount
            skipped += 1 - cur.rowcount
        conn.commit()
        print(f"Current catalogue seed complete: {inserted} inserted, {skipped} already existed.")
        print(f"Superseded products deactivated; {len(approved_ids)} current catalogue IDs retained.")
        print("All current products remain unpublished with zero price and stock.")
    finally:
        conn.close()


if __name__ == "__main__":
    main()
