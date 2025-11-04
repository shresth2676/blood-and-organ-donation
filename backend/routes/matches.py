from flask import Blueprint, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from ..extensions import db
from ..models import Match, User, DonationRequest


matches_bp = Blueprint("matches", __name__)


@matches_bp.post("/match")
@jwt_required()
def create_match():
    identity = get_jwt_identity() or {}
    is_admin = identity.get("user_type") == "admin" if identity else False
    if not is_admin:
        return jsonify({"error": "forbidden"}), 403

    data = request.get_json(silent=True) or {}
    donor_id = data.get("donor_id")
    recipient_id = data.get("recipient_id")
    donation_type = data.get("donation_type")  # blood / organ
    request_id = data.get("request_id")  # optional: link and mark matched

    if not donor_id or not recipient_id or donation_type not in ("blood", "organ"):
        return jsonify({"error": "validation", "message": "donor_id, recipient_id, donation_type required"}), 400

    donor = User.query.get_or_404(donor_id)
    recipient = User.query.get_or_404(recipient_id)

    # Simple compatibility check
    if donation_type == "blood":
        if donor.blood_group is None or recipient.blood_group is None:
            return jsonify({"error": "incompatible", "message": "Missing blood group"}), 400
        if donor.blood_group != recipient.blood_group:
            return jsonify({"error": "incompatible", "message": "Blood group mismatch"}), 400
    else:
        # organ
        if donor.organ_type is None or recipient.organ_type is None:
            return jsonify({"error": "incompatible", "message": "Missing organ type"}), 400
        if donor.organ_type.lower() != recipient.organ_type.lower():
            return jsonify({"error": "incompatible", "message": "Organ type mismatch"}), 400

    m = Match(donor_id=donor.id, recipient_id=recipient.id, donation_type=donation_type, status="active")
    db.session.add(m)

    if request_id:
        dr = DonationRequest.query.get(request_id)
        if dr:
            dr.status = "matched"

    db.session.commit()
    return jsonify(m.to_dict()), 201


@matches_bp.get("/matches")
@jwt_required(optional=True)
def list_matches():
    ms = Match.query.order_by(Match.id.desc()).all()
    return jsonify([m.to_dict() for m in ms])


