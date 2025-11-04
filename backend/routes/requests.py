from flask import Blueprint, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from ..extensions import db
from ..models import DonationRequest
from ..utils.validators import require_fields


requests_bp = Blueprint("requests", __name__)


@requests_bp.post("/request")
@jwt_required()
def create_request():
    identity = get_jwt_identity() or {}
    requester_id = identity.get("id")
    data = request.get_json(silent=True) or {}

    # Either blood_group or organ_type must be provided
    if not (data.get("blood_group") or data.get("organ_type")):
        return jsonify({"error": "validation", "message": "blood_group or organ_type required"}), 400

    donation_request = DonationRequest(
        requester_id=requester_id,
        blood_group=(data.get("blood_group") or None),
        organ_type=(data.get("organ_type") or None),
        urgency_level=(data.get("urgency_level") or None),
        hospital_name=(data.get("hospital_name") or None),
        city=(data.get("city") or None),
        status="pending",
    )

    db.session.add(donation_request)
    db.session.commit()
    return jsonify(donation_request.to_dict()), 201


@requests_bp.get("/requests")
@jwt_required(optional=True)
def list_requests():
    requests_q = DonationRequest.query.order_by(DonationRequest.id.desc())
    return jsonify([r.to_dict() for r in requests_q.all()])


@requests_bp.put("/request/<int:req_id>")
@jwt_required()
def update_request(req_id: int):
    identity = get_jwt_identity() or {}
    is_admin = identity.get("user_type") == "admin" if identity else False
    req = DonationRequest.query.get_or_404(req_id)

    # Admin or owner can update
    if not (is_admin or req.requester_id == identity.get("id")):
        return jsonify({"error": "forbidden"}), 403

    data = request.get_json(silent=True) or {}
    for key in ["blood_group", "organ_type", "urgency_level", "hospital_name", "city", "status"]:
        if key in data:
            setattr(req, key, (data.get(key) or None))
    db.session.commit()
    return jsonify(req.to_dict())


