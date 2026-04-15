from flask_jwt_extended import create_access_token

def generate_token(user_id, email, role):
    return create_access_token(
        identity={"id": user_id, "email": email, "role": role}
    )
