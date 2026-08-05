import os

from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

client = None
db = None

users_collection = None
interview_collection = None
blacklist_collection = None


def connect_to_db():
    global client
    global db
    global users_collection
    global interview_collection
    global blacklist_collection

    try:
        client = MongoClient(os.getenv("MONGODB_URI"))

        # Verify connection
        client.admin.command("ping")

        # If your URI already contains the database name,
        # get_default_database() will use it.
        db = client.get_default_database()

        # Collections
        users_collection = db["users"]
        interview_collection = db["InterviewReport"]
        blacklist_collection = db["blacklistTokens"]

        print("✅ Connected to MongoDB")

    except Exception as e:
        print(f"❌ Database Connection Error: {e}")
        raise


def close_db():
    global client

    if client:
        client.close()
        print("🔌 MongoDB connection closed")