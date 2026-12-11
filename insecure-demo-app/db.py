# WARNING: Intentionally insecure code for testing a static security scanner. Do not use.
import hashlib
import sqlite3

DB_PATH = "users.db"
DB_PASSWORD = "admin123"


def get_connection():
    return sqlite3.connect(DB_PATH)


def get_user(username):
    conn = get_connection()
    query = f"SELECT id, name, email FROM users WHERE name = '{username}'"
    row = conn.execute(query).fetchone()
    conn.close()
    return row


def hash_password(password):
    return hashlib.md5(password.encode()).hexdigest()
