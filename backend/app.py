from datetime import timedelta
import os

from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from .config import load_config
from .extensions import db, migrate
from .routes.auth import auth_bp
from .routes.users import users_bp
from .routes.requests import requests_bp
from .routes.matches import matches_bp


def create_app() -> Flask:
    app = Flask(__name__)

    # Load configuration from environment / .env
    load_config(app)

    # Extensions
    db.init_app(app)
    migrate.init_app(app, db)

    # JWT
    jwt = JWTManager(app)

    # CORS for React frontend - permissive configuration for development
    # This allows all origins, methods, and headers needed for the frontend
    CORS(
        app,
        origins=["http://localhost:3000", "http://localhost:8080"],
        methods=["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
        allow_headers=["Content-Type", "Authorization", "X-Requested-With"],
        supports_credentials=True,
        expose_headers=["Content-Type"]
    )

    # Blueprints
    app.register_blueprint(auth_bp, url_prefix="/api")
    app.register_blueprint(users_bp, url_prefix="/api")
    app.register_blueprint(requests_bp, url_prefix="/api")
    app.register_blueprint(matches_bp, url_prefix="/api")

    # Health check
    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok"}), 200

    # Error handlers
    @app.errorhandler(400)
    def bad_request(e):
        return jsonify({"error": "bad_request", "message": str(e)}), 400

    @app.errorhandler(401)
    def unauthorized(e):
        return jsonify({"error": "unauthorized", "message": str(e)}), 401

    @app.errorhandler(403)
    def forbidden(e):
        return jsonify({"error": "forbidden", "message": str(e)}), 403

    @app.errorhandler(404)
    def not_found(e):
        return jsonify({"error": "not_found", "message": str(e)}), 404

    @app.errorhandler(422)
    def unprocessable(e):
        return jsonify({"error": "unprocessable_entity", "message": str(e)}), 422

    @app.errorhandler(500)
    def server_error(e):
        import traceback
        # In development, show the actual error
        if os.getenv("FLASK_ENV") == "development":
            return jsonify({
                "error": "server_error",
                "message": str(e),
                "traceback": traceback.format_exc()
            }), 500
        return jsonify({"error": "server_error", "message": "An unexpected error occurred."}), 500

    return app


if __name__ == "__main__":
    application = create_app()
    application.run(host="0.0.0.0", port=int(os.getenv("PORT", 5000)))


