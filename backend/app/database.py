from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings

client: AsyncIOMotorClient = None
_db = None

async def init_db():
    global client, _db
    client = AsyncIOMotorClient(settings.MONGO_URI)
    _db = client[settings.DB_NAME]
    print("✅ Database connected")

def get_db():
    if _db is None:
        raise RuntimeError("❌ Database not initialized. Did you forget to call init_db()?")
    return _db
