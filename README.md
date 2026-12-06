# Avanti Express

Static site built with Python + Jinja2.

```
python -m venv .venv && .venv/bin/pip install -r build-requirements.txt
.venv/bin/python build.py   # outputs to docs/
python -m http.server -d docs
```

Edit copy/images in `content.py`, layout in `templates/`, styles in `static/style.css`.
