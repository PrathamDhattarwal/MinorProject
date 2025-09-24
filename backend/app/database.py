import motor.motor_asyncio
from app.core.config import settings

client = None
db = None

async def init_db():
    global client, db
    client = motor.motor_asyncio.AsyncIOMotorClient(settings.MONGO_URI)
    db = client[settings.DB_NAME]
