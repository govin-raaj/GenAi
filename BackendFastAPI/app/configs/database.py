import os
from pathlib import Path
from dotenv import load_dotenv
from pymongo import MongoClient

client = None
db = None

for env_path in [Path(__file__).resolve().parents[1] / ".env", Path(__file__).resolve().parents[2] / "Backend" / ".env"]:
    if env_path.exists():
        load_dotenv(env_path)
        break


def connect_to_db():
    global client, db
    if client is not None:
        return client

    mongo_uri = os.getenv("MONGODB_URI")
    if not mongo_uri:
        print("MONGODB_URI is not set; skipping MongoDB connection")
        return None

    try:
        client = MongoClient(mongo_uri)
        db = client.get_default_database()
        print("Connected to MongoDB:", db.name)
    except Exception as exc:
        print("MongoDB connection failed:", exc)
        client = None
        db = None

    return client


def get_db():
    global db
    if client is None:
        connect_to_db()
    if db is None:
        raise RuntimeError("MongoDB is not available")
    return db
