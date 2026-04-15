import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.getenv("SECRET_KEY")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")

    SQLALCHEMY_DATABASE_URI = "mysql+pymysql://root:rootpassword12345@localhost/local_business"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = "0b9b3e6e3ee5c5f2f1b9c7e2ca4b52f4e1890a45f6b97c55d4d8b7a1cd908f41"

    DB_USER = os.getenv("DB_USER")
    DB_PASSWORD = os.getenv("DB_PASSWORD")
    DB_HOST = os.getenv("DB_HOST", "localhost")
    DB_PORT = os.getenv("DB_PORT", "3306")
    DB_NAME = os.getenv("DB_NAME")

    SQLALCHEMY_DATABASE_URI = (
        f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # ---- Upload settings ----
    UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.dirname(__file__)), os.getenv("UPLOAD_FOLDER", "uploads"))
    MAX_CONTENT_LENGTH = int(os.getenv("MAX_CONTENT_LENGTH", 5 * 1024 * 1024))  # bytes
    ALLOWED_IMAGE_EXTENSIONS = set(
        e.strip().lower() for e in os.getenv("ALLOWED_IMAGE_EXTENSIONS", "png,jpg,jpeg,gif").split(",")
    )
