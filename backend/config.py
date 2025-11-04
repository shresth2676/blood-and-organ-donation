import os
from datetime import timedelta

from dotenv import load_dotenv


def load_config(app):
    # Load .env into environment
    load_dotenv()

    app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret-key-change-me")

    # Database connection - MySQL or SQLite fallback
    database_url = os.getenv("DATABASE_URL")
    
    # If DATABASE_URL not set or MySQL fails, fallback to SQLite for development
    if not database_url:
        # Use SQLite as fallback
        app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///redcross_ai_hub.db"
    else:
        app.config["SQLALCHEMY_DATABASE_URI"] = database_url
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # JWT
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", app.config["SECRET_KEY"])  # reuse if unset
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=int(os.getenv("JWT_EXPIRES_HOURS", "12")))


