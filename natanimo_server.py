#!/usr/bin/env python3

import json
import sqlite3
import time
import urllib.parse
from collections import defaultdict, deque
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parent
DB_PATH = ROOT / "natanimo.db"
MAX_REQUEST_BYTES = 16 * 1024
RATE_LIMIT_WINDOW_SECONDS = 60
RATE_LIMIT_POSTS = 30
post_requests = defaultdict(deque)


def connect_db():
    connection = sqlite3.connect(DB_PATH, timeout=5)
    connection.execute("PRAGMA busy_timeout=5000")
    connection.execute("PRAGMA foreign_keys=ON")
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    with connect_db() as db:
        db.execute("PRAGMA journal_mode=WAL")
        db.execute("PRAGMA synchronous=NORMAL")
        db.executescript(
            """
            CREATE TABLE IF NOT EXISTS favorites (
                title TEXT PRIMARY KEY,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS watch_status (
                title TEXT PRIMARY KEY,
                status TEXT NOT NULL,
                rating INTEGER,
                note TEXT,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS comments (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                page TEXT NOT NULL,
                author TEXT NOT NULL,
                body TEXT NOT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS collections (
                name TEXT PRIMARY KEY,
                titles TEXT NOT NULL,
                updated_at TEXT DEFAULT CURRENT_TIMESTAMP
            );
            """
        )


class NatAnimoHandler(SimpleHTTPRequestHandler):
    server_version = "NatAnimo"
    sys_version = ""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def list_directory(self, path):
        self.send_error(404)
        return None

    def send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def send_security_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()")
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; "
            "script-src 'self' 'unsafe-inline'; connect-src 'self'; object-src 'none'; "
            "base-uri 'self'; frame-ancestors 'none'",
        )

    def end_headers(self):
        self.send_security_headers()
        super().end_headers()

    def is_sensitive_path(self):
        path = urllib.parse.unquote(urllib.parse.urlparse(self.path).path).lstrip("/")
        name = Path(path).name
        return (
            name.startswith(".")
            or name in {"natanimo.db", "natanimo.db-wal", "natanimo.db-shm", "natanimo_server.py"}
            or "/." in f"/{path}"
        )

    def send_error(self, code, message=None, explain=None):
        self.send_response(code)
        if code == 404:
            not_found_page = ROOT / "404.html"
            if not_found_page.is_file():
                body = not_found_page.read_bytes()
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(body)))
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                self.wfile.write(body)
                return
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        text = f"{code} {message or self.responses.get(code, ('Error',))[0]}"
        self.wfile.write(text.encode("utf-8"))

    def rate_limit_allowed(self):
        now = time.monotonic()
        key = self.client_address[0]
        requests = post_requests[key]
        while requests and now - requests[0] >= RATE_LIMIT_WINDOW_SECONDS:
            requests.popleft()
        if len(requests) >= RATE_LIMIT_POSTS:
            return False
        requests.append(now)
        return True

    def read_json(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > MAX_REQUEST_BYTES:
            return {}
        try:
            return json.loads(self.rfile.read(length).decode("utf-8"))
        except (json.JSONDecodeError, UnicodeDecodeError):
            return None

    def do_GET(self):
        path = urllib.parse.urlparse(self.path).path
        if self.is_sensitive_path():
            self.send_error(404)
            return
        if path == "/api/health":
            self.send_json(200, {"ok": True, "database": str(DB_PATH.name)})
            return
        if path == "/api/library":
            with connect_db() as db:
                favorites = [row["title"] for row in db.execute("SELECT title FROM favorites ORDER BY title")]
                statuses = [dict(row) for row in db.execute("SELECT * FROM watch_status ORDER BY title")]
                collections = [dict(row) for row in db.execute("SELECT * FROM collections ORDER BY name")]
            self.send_json(200, {"favorites": favorites, "statuses": statuses, "collections": collections})
            return
        if path == "/api/comments":
            page = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query).get("page", [""])[0]
            with connect_db() as db:
                rows = db.execute(
                    "SELECT id, page, author, body, created_at FROM comments WHERE (? = '' OR page = ?) ORDER BY id DESC",
                    (page, page),
                ).fetchall()
            self.send_json(200, [dict(row) for row in rows])
            return
        super().do_GET()

    def do_POST(self):
        path = urllib.parse.urlparse(self.path).path
        if not self.rate_limit_allowed():
            self.send_json(429, {"error": "Çok fazla istek gönderildi. Lütfen biraz bekleyin."})
            return
        if self.headers.get("Content-Type", "").split(";", 1)[0].strip().lower() != "application/json":
            self.send_json(415, {"error": "Content-Type application/json olmalıdır."})
            return
        data = self.read_json()
        if data is None:
            self.send_json(400, {"error": "Geçersiz JSON."})
            return
        if not isinstance(data, dict):
            self.send_json(400, {"error": "JSON nesnesi bekleniyor."})
            return
        if not data or int(self.headers.get("Content-Length", "0")) > MAX_REQUEST_BYTES:
            self.send_json(413, {"error": "İstek gövdesi çok büyük."})
            return

        if path == "/api/status":
            title = str(data.get("title", "")).strip()
            status = str(data.get("status", "")).strip()
            if not title or len(title) > 120 or status not in {"planned", "watching", "completed", "dropped"}:
                self.send_json(400, {"error": "title ve geçerli status gerekli."})
                return
            rating = data.get("rating")
            if rating is not None:
                try:
                    rating = int(rating)
                except (TypeError, ValueError):
                    rating = None
            note = str(data.get("note", "")).strip()
            if len(note) > 2000:
                self.send_json(400, {"error": "Not 2000 karakterden uzun olamaz."})
                return
            with connect_db() as db:
                db.execute(
                    """
                    INSERT INTO watch_status(title, status, rating, note, updated_at)
                    VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
                    ON CONFLICT(title) DO UPDATE SET
                        status=excluded.status,
                        rating=excluded.rating,
                        note=excluded.note,
                        updated_at=CURRENT_TIMESTAMP
                    """,
                    (title, status, rating, note),
                )
            self.send_json(200, {"ok": True})
            return

        if path == "/api/favorite":
            title = str(data.get("title", "")).strip()
            if not title or len(title) > 120:
                self.send_json(400, {"error": "title gerekli."})
                return
            favorite = bool(data.get("favorite", True))
            with connect_db() as db:
                if favorite:
                    db.execute("INSERT OR IGNORE INTO favorites(title) VALUES (?)", (title,))
                else:
                    db.execute("DELETE FROM favorites WHERE title = ?", (title,))
            self.send_json(200, {"ok": True})
            return

        if path == "/api/comments":
            page = str(data.get("page", "")).strip()
            author = str(data.get("author", "")).strip()[:80]
            body = str(data.get("body", "")).strip()
            if not page or len(page) > 255 or not author or not body:
                self.send_json(400, {"error": "page, author ve body gerekli."})
                return
            if len(body) > 2000:
                self.send_json(400, {"error": "Yorum 2000 karakterden uzun olamaz."})
                return
            with connect_db() as db:
                cursor = db.execute(
                    "INSERT INTO comments(page, author, body) VALUES (?, ?, ?)",
                    (page, author, body),
                )
                comment_id = cursor.lastrowid
            self.send_json(201, {"ok": True, "id": comment_id})
            return

        self.send_json(404, {"error": "API uç noktası bulunamadı."})


if __name__ == "__main__":
    initialize_database()
    server = ThreadingHTTPServer(("127.0.0.1", 8000), NatAnimoHandler)
    server.daemon_threads = True
    server.request_queue_size = 32
    print(f"NatAnimo: http://127.0.0.1:8000/Giriş Sayfaları/index.html")
    print(f"SQLite: {DB_PATH}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
