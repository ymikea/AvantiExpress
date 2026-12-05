"""Render Jinja2 templates to static HTML in docs/."""
import shutil
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, select_autoescape

from content import NAV, PAGES, SITE

ROOT = Path(__file__).parent
OUT = ROOT / "docs"


def main():
    env = Environment(loader=FileSystemLoader(ROOT / "templates"),
                      autoescape=select_autoescape(["html"]))
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    shutil.copytree(ROOT / "static", OUT / "static")
    for filename, ctx in PAGES.items():
        html = env.get_template(filename).render(site=SITE, nav=NAV, page=filename, **ctx)
        (OUT / filename).write_text(html, encoding="utf-8")
        print("built", filename)


if __name__ == "__main__":
    main()
