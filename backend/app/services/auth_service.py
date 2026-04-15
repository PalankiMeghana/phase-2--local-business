from ..extensions import db
from ..models.user import User
from ..auth.jwt_handlers import generate_token

def register_user(data):
    name = data.get("name")
    email = data.get("email")
    password = data.get("password")
    role = data.get("role", "customer")

    # check if email exists
    existing = User.query.filter_by(email=email).first()
    if existing:
        return {"error": "Email already exists"}, 400

    user = User(
        name=name,
        email=email,
        role=role
    )
    user.set_password(password)

    db.session.add(user)
    db.session.commit()

    return {"message": "Registration successful"}, 201


def login_user(data):
    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email=email).first()

    if not user or not user.check_password(password):
        return {"error": "Invalid email or password"}, 401

    token = generate_token(user.id, user.email, user.role)

    return {
        "message": "Login successful",
        "token": token,
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role
        }
    }, 200
