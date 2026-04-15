from flask import Blueprint, render_template

admin_ui_bp = Blueprint(
    "admin_ui",
    __name__,
    template_folder="../../admin_panel"
)

@admin_ui_bp.route("/admin")
def admin_home():
    return render_template("index.html")

@admin_ui_bp.route("/admin/login")
def admin_login():
    return render_template("login.html")

@admin_ui_bp.route("/admin/vendors")
def admin_vendors():
    return render_template("vendors.html")
