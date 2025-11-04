from datetime import datetime

from .extensions import db


class TimestampMixin:
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)


class User(db.Model, TimestampMixin):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(255), unique=True, index=True, nullable=False)
    phone = db.Column(db.String(32), unique=True, nullable=True)
    password_hash = db.Column(db.String(255), nullable=False)
    blood_group = db.Column(db.String(8), nullable=True)
    organ_type = db.Column(db.String(64), nullable=True)
    city = db.Column(db.String(120), nullable=True)
    user_type = db.Column(db.String(32), nullable=False)  # donor / recipient / admin

    donation_requests = db.relationship("DonationRequest", backref="requester", lazy=True)

    def to_safe_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "phone": self.phone,
            "blood_group": self.blood_group,
            "organ_type": self.organ_type,
            "city": self.city,
            "user_type": self.user_type,
            "created_at": self.created_at.isoformat(),
        }


class DonationRequest(db.Model, TimestampMixin):
    __tablename__ = "donation_requests"

    id = db.Column(db.Integer, primary_key=True)
    requester_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    blood_group = db.Column(db.String(8), nullable=True)
    organ_type = db.Column(db.String(64), nullable=True)
    urgency_level = db.Column(db.String(32), nullable=True)
    hospital_name = db.Column(db.String(255), nullable=True)
    city = db.Column(db.String(120), nullable=True)
    status = db.Column(db.String(32), nullable=False, default="pending")  # pending / matched / completed

    def to_dict(self):
        return {
            "id": self.id,
            "requester_id": self.requester_id,
            "blood_group": self.blood_group,
            "organ_type": self.organ_type,
            "urgency_level": self.urgency_level,
            "hospital_name": self.hospital_name,
            "city": self.city,
            "status": self.status,
            "created_at": self.created_at.isoformat(),
        }


class Match(db.Model):
    __tablename__ = "matches"

    id = db.Column(db.Integer, primary_key=True)
    donor_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    recipient_id = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    donation_type = db.Column(db.String(32), nullable=False)  # blood / organ
    status = db.Column(db.String(32), nullable=False, default="active")  # active / completed
    matched_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    donor = db.relationship("User", foreign_keys=[donor_id])
    recipient = db.relationship("User", foreign_keys=[recipient_id])

    def to_dict(self):
        return {
            "id": self.id,
            "donor_id": self.donor_id,
            "recipient_id": self.recipient_id,
            "donation_type": self.donation_type,
            "status": self.status,
            "matched_at": self.matched_at.isoformat(),
        }


