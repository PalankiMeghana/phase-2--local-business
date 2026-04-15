import os
from werkzeug.utils import secure_filename
from flask import current_app

def allowed_image(filename):
    if "." not in filename:
        return False
    ext = filename.rsplit(".", 1)[1].lower()
    return ext in current_app.config["ALLOWED_IMAGE_EXTENSIONS"]

def save_image(file, folder):
    """
    file = FileStorage object from request.files
    folder = subfolder inside uploads/
    """
    if not allowed_image(file.filename):
        return None, "Invalid image format"

    filename = secure_filename(file.filename)
    upload_path = os.path.join(current_app.config["UPLOAD_FOLDER"], folder)

    # create subfolder if missing
    os.makedirs(upload_path, exist_ok=True)

    filepath = os.path.join(upload_path, filename)
    file.save(filepath)

    # Return relative path (DB-friendly)
    relative_path = f"{folder}/{filename}"

    return relative_path, None
