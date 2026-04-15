# 📘 Database Documentation — Major Project

This document describes the database schema, ER diagram, admin workflow, and API references for the project.

---

# 1. 📌 ER Diagram

## Entities:
- **users** — Stores vendors/customers
- **businesses** — Vendor business listings
- **products** — Products under each business
- **admin** — Admin accounts that approve vendors

### Relationships:
- User (vendor) **1 → N** Business
- Business **1 → N** Products
- Admin **approves** Business (sets `is_approved = True`)

### Diagram (ASCII)
