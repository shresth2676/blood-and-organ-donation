import re
from datetime import datetime

import bcrypt
from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token

from ..extensions import db
from ..models import User
from ..utils.validators import require_fields, is_valid_email


auth_bp = Blueprint("auth", __name__)


@auth_bp.post("/register")
def register():
    try:
        data = request.get_json(silent=True) or {}
        require_fields(data, ["name", "email", "password", "user_type"])

        email = (data.get("email") or "").strip().lower()
        if not is_valid_email(email):
            return jsonify({"error": "invalid_email"}), 400

        # Check if email already exists
        try:
            if User.query.filter_by(email=email).first():
                return jsonify({"error": "email_in_use"}), 409
        except Exception as e:
            error_msg = str(e)
            if "Access denied" in error_msg or "1045" in error_msg:
                return jsonify({
                    "error": "database_connection_error",
                    "message": "Cannot connect to MySQL database. Please check your DATABASE_URL in .env file. Error: MySQL authentication failed."
                }), 500
            elif "Table" in error_msg and "doesn't exist" in error_msg:
                return jsonify({
                    "error": "database_setup_error",
                    "message": "Database tables don't exist. Please run: flask db upgrade"
                }), 500
            return jsonify({"error": "database_error", "message": f"Database error: {error_msg}"}), 500

        password = data.get("password")
        salt = bcrypt.gensalt()
        pw_hash = bcrypt.hashpw(password.encode("utf-8"), salt).decode("utf-8")

        user = User(
            name=(data.get("name") or "").strip(),
            email=email,
            phone=(data.get("phone") or "").strip() or None,
            password_hash=pw_hash,
            blood_group=(data.get("blood_group") or None),
            organ_type=(data.get("organ_type") or None),
            city=(data.get("city") or None),
            user_type=(data.get("user_type") or "donor").strip(),
        )

        db.session.add(user)
        db.session.commit()

        token = create_access_token(identity={"id": user.id, "user_type": user.user_type})
        return jsonify({"token": token, "user": user.to_safe_dict()}), 201
    except Exception as e:
        db.session.rollback()
        error_msg = str(e)
        if "Access denied" in error_msg or "1045" in error_msg:
            return jsonify({
                "error": "database_connection_error",
                "message": "Cannot connect to MySQL database. Please check your DATABASE_URL in .env file."
            }), 500
        elif "Table" in error_msg and "doesn't exist" in error_msg:
            return jsonify({
                "error": "database_setup_error",
                "message": "Database tables don't exist. Please run: flask db upgrade"
            }), 500
        return jsonify({"error": "server_error", "message": error_msg}), 500


@auth_bp.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    require_fields(data, ["email", "password"])

    email = (data.get("email") or "").strip().lower()
    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"error": "invalid_credentials"}), 401

    if not bcrypt.checkpw(data.get("password").encode("utf-8"), user.password_hash.encode("utf-8")):
        return jsonify({"error": "invalid_credentials"}), 401

    token = create_access_token(identity={"id": user.id, "user_type": user.user_type})
    return jsonify({"token": token, "user": user.to_safe_dict()}), 200


