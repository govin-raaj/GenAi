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

    mongo_uri = os.getenv("MONGODB_URI")

    if not mongo_uri:
        print("⚠️ MONGODB_URI is not set. Database features will be unavailable until configured.")
        return False

    try:
        client = MongoClient(mongo_uri)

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
        return True

    except Exception as e:
        print(f"⚠️ Database Connection Error: {e}")
        client = None
        db = None
        users_collection = None
        interview_collection = None
        blacklist_collection = None
        return False


def close_db():
    global client

    if client:
        client.close()
        print("🔌 MongoDB connection closed")

    client = None
    db = None
    users_collection = None
    interview_collection = None
    blacklist_collection = None