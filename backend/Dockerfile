FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY main.py .
COPY admin.html .
COPY catalogue_seed.csv seed_catalogue.py ./
ENV PYTHONUNBUFFERED=1
EXPOSE 8000
# Initialize the staging schema and sync the confirmed catalogue on each fresh container start.
# SQLite is temporary on Render's free web-service filesystem; use a separate persistent
# PostgreSQL database before accepting real orders or relying on inventory.
CMD ["sh", "-c", "python -c 'import main; main.init_db(); import seed_catalogue; seed_catalogue.main()' && uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}"]
