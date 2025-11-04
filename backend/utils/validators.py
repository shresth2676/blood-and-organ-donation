import re
from flask import abort


EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def is_valid_email(email: str) -> bool:
    return bool(EMAIL_RE.match(email or ""))


def require_fields(data: dict, fields: list[str]):
    missing = [f for f in fields if not data.get(f)]
    if missing:
        abort(400, description=f"Missing fields: {', '.join(missing)}")


