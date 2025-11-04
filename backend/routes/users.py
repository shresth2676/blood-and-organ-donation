from flask import Blueprint, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from ..extensions import db
from ..models import User
from ..utils.validators import require_fields


users_bp = Blueprint("users", __name__)


def require_admin():
    identity = get_jwt_identity() or {}
    if not identity or identity.get("user_type") != "admin":
        return False
    return True


@users_bp.get("/users")
@jwt_required()
def list_users():
    if not require_admin():
        return jsonify({"error": "forbidden"}), 403
    users = User.query.order_by(User.id.desc()).all()
    return jsonify([u.to_safe_dict() for u in users])


@users_bp.get("/donors")
def list_donors():
    donors = User.query.filter(User.user_type == "donor").all()
    return jsonify([u.to_safe_dict() for u in donors])


@users_bp.get("/recipients")
def list_recipients():
    recipients = User.query.filter(User.user_type == "recipient").all()
    return jsonify([u.to_safe_dict() for u in recipients])


@users_bp.get("/user/<int:user_id>")
@jwt_required(optional=True)
def get_user(user_id: int):
    user = User.query.get_or_404(user_id)
    return jsonify(user.to_safe_dict())


@users_bp.put("/user/<int:user_id>")
@jwt_required()
def update_user(user_id: int):
    identity = get_jwt_identity() or {}
    requester_id = identity.get("id") if identity else None
    is_admin = identity.get("user_type") == "admin" if identity else False

    if not is_admin and requester_id != user_id:
        return jsonify({"error": "forbidden"}), 403

    user = User.query.get_or_404(user_id)
    data = request.get_json(silent=True) or {}

    for key in ["name", "phone", "blood_group", "organ_type", "city"]:
        if key in data:
            setattr(user, key, (data.get(key) or None))

    db.session.commit()
    return jsonify(user.to_safe_dict())


@users_bp.delete("/user/<int:user_id>")
@jwt_required()
def delete_user(user_id: int):
    if not require_admin():
        return jsonify({"error": "forbidden"}), 403
    user = User.query.get_or_404(user_id)
    db.session.delete(user)
    db.session.commit()
    return jsonify({"deleted": True})


