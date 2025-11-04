## Blood and Organ Donation Backend (Flask + MySQL)

RESTful backend for a Blood and Organ Donation platform. Built with Flask, SQLAlchemy, JWT auth, bcrypt, and CORS for a React (TypeScript) frontend.

### Features
- Users, Donation Requests, Matches
- JWT Authentication (`flask-jwt-extended`)
- Password hashing (`bcrypt`)
- MySQL via SQLAlchemy (PyMySQL driver)
- CORS enabled for `http://localhost:3000`

### Project Structure
```
backend/
  __init__.py
  app.py
  config.py
  extensions.py
  models.py
  routes/
    auth.py
    users.py
    requests.py
    matches.py
  utils/
    validators.py
requirements.txt
README.md
```

### Prerequisites
- Python 3.10+
- MySQL 8+

Create a database (example):
```sql
CREATE DATABASE redcross_ai_hub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Environment Variables
Create a `.env` file (in the project root or alongside `backend/`) with:
```
SECRET_KEY=change-this-secret
JWT_SECRET_KEY=change-this-jwt-secret
# Format: mysql+pymysql://USER:PASSWORD@HOST:PORT/DB_NAME
DATABASE_URL=mysql+pymysql://root:password@localhost:3306/redcross_ai_hub
CORS_ORIGIN=http://localhost:3000
```

### Install and Run
```bash
pip install -r requirements.txt

# On Windows PowerShell (set the app factory)
$env:FLASK_APP = "backend"
# Optional for dev
$env:FLASK_ENV = "development"

flask run
```

The server runs at `http://127.0.0.1:5000`.

### API Endpoints

Auth
- POST `/api/register` — Register a user
- POST `/api/login` — Login and get JWT

Users
- GET `/api/users` — Admin only
- GET `/api/donors`
- GET `/api/recipients`
- GET `/api/user/<id>`
- PUT `/api/user/<id>` — Owner or Admin
- DELETE `/api/user/<id>` — Admin only

Donation Requests
- POST `/api/request` — Authenticated
- GET `/api/requests`
- PUT `/api/request/<id>` — Owner or Admin

Matching
- POST `/api/match` — Admin only
- GET `/api/matches`

### Notes
- The simple matching checks for exact blood group or organ type match.
- Errors return JSON with HTTP status codes.


