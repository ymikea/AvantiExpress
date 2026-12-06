"""Minimal WSGI entrypoint (no dependencies) that serves the pre-built site in docs/.

Needed because Vercel treats a repo containing Python files as a Python app.
Run `python build.py` first to regenerate docs/.
"""
import mimetypes
from pathlib import Path

DOCS = (Path(__file__).parent / "docs").resolve()


def app(environ, start_response):
    path = environ.get("PATH_INFO", "/").lstrip("/") or "index.html"
    target = (DOCS / path).resolve()
    if target.is_dir():
        target = target / "index.html"
    if not target.is_file() and not target.suffix:
        target = target.with_suffix(".html")
    if DOCS not in target.parents or not target.is_file():
        start_response("404 Not Found", [("Content-Type", "text/plain")])
        return [b"Not found"]
    ctype = mimetypes.guess_type(target.name)[0] or "application/octet-stream"
    start_response("200 OK", [("Content-Type", ctype), ("Cache-Control", "public, max-age=300")])
    return [target.read_bytes()]
