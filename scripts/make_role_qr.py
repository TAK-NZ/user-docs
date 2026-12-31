#!/usr/bin/env python3
"""Generate the ATAK role links, QR codes and printable role cards.

The role tables on the Colour Coding page are the source for role names,
descriptions and dots. This script reads them and writes:

  * the "Open in ATAK" link and "Show QR code" block in each table row
  * one QR code per role in docs/assets/images/role-qr/
  * docs/assets/downloads/atak-role-cards.pdf

Run it again after changing a role. See README.md.
"""

import datetime
import html
import pathlib
import re
from urllib.parse import quote

import segno
from playwright.sync_api import sync_playwright

DOCS = pathlib.Path(__file__).resolve().parent.parent / "docs"
PAGE = DOCS / "concepts" / "colour-coding.md"
QR_DIR = DOCS / "assets" / "images" / "role-qr"
PDF = DOCS / "assets" / "downloads" / "atak-role-cards.pdf"

# Must match cims-roles.json in TAK-NZ/tak-infra: ATAK finds a custom role by
# its exact name and abbreviation.
CIMS_ABBREVIATIONS = {
    "Controller": "IC",
    "Response Manager": "RM",
    "Safety": "SO",
    "Intelligence": "IN",
    "Planning": "PL",
    "Operations": "OP",
    "Logistics": "LG",
    "Public Information Management": "PI",
    "Welfare": "WF",
    "Recovery": "RC",
    "Liaison Officer": "LO",
    "Iwi/Māori Representative": "IW",
}
CIMS_FALLBACK = "HQ"

# Roles built into ATAK that get a code. Sniper and Forward Observer do not.
FIELD_ROLES = ["Team Member", "Team Lead", "Medic", "RTO", "K9", "HQ"]

ROW = re.compile(
    r"^\| !\[[^\]]*\]\(\.\./assets/images/roles/(?P<slug>[a-z0-9-]+)\.png\)\{[^}]*\}"
    r" \| \*\*(?P<name>[^*]+)\*\* \| (?P<text>.*?) \|$"
)
CONTROLS = "<br>["


def preference_url(name):
    """The ATAK preference link that sets one role."""
    if name in CIMS_ABBREVIATIONS:
        settings = [
            ("atakRoleType", "string", CIMS_FALLBACK),
            ("customRole", "string", name),
            ("customRoleAbbreviation", "string", CIMS_ABBREVIATIONS[name]),
            ("customRoleUseTypeIcon", "boolean", "false"),
        ]
    else:
        # A link cannot delete a setting, so a built-in role blanks the
        # custom role left by an earlier CIMS role.
        settings = [
            ("atakRoleType", "string", name),
            ("customRole", "string", ""),
            ("customRoleAbbreviation", "string", ""),
        ]
    query = "&".join(
        f"key{i}={key}&type{i}={kind}&value{i}={quote(value, safe='')}"
        for i, (key, kind, value) in enumerate(settings, start=1)
    )
    return f"tak://com.atakmap.app/preference?{query}"


def update_page():
    """Add the link and QR block to each role row. Returns the roles."""
    roles = []
    lines = PAGE.read_text(encoding="utf-8").split("\n")
    for number, line in enumerate(lines):
        match = ROW.match(line)
        if not match:
            continue
        slug, name = match["slug"], match["name"]
        if name not in CIMS_ABBREVIATIONS and name not in FIELD_ROLES:
            continue
        text = match["text"].split(CONTROLS)[0]
        url = preference_url(name)
        roles.append({"slug": slug, "name": name, "text": text, "url": url})
        controls = (
            f"{CONTROLS}Open in ATAK (Android)]({url})"
            '<details class="tak-qr"><summary>Show QR code</summary>'
            f"![QR code that sets the {name} role in ATAK]"
            f"(../assets/images/role-qr/{slug}.svg){{ .off-glb }}</details>"
        )
        lines[number] = (
            f"| ![{name} dot](../assets/images/roles/{slug}.png){{ width=40 .off-glb }}"
            f" | **{name}** | {text}{controls} |"
        )
    missing = set(CIMS_ABBREVIATIONS) | set(FIELD_ROLES)
    missing -= {role["name"] for role in roles}
    if missing:
        raise SystemExit(f"No table row on {PAGE.name} for: {', '.join(sorted(missing))}")
    PAGE.write_text("\n".join(lines), encoding="utf-8")
    return roles


def write_qr_codes(roles):
    QR_DIR.mkdir(parents=True, exist_ok=True)
    for role in roles:
        segno.make(role["url"], error="m", micro=False, boost_error=False).save(
            QR_DIR / f"{role['slug']}.svg", border=4, light="#fff", omitsize=True
        )


def card(role, version):
    logo = (DOCS / "assets" / "images" / "logo-wide.svg").as_uri()
    dot = (DOCS / "assets" / "images" / "roles" / f"{role['slug']}.png").as_uri()
    qr = (QR_DIR / f"{role['slug']}.svg").as_uri()
    stand_down = " Use this card at stand-down." if role["name"] == "Team Member" else ""
    return f"""
    <div class="card">
      <header><img src="{logo}" alt="TAK.NZ"><span>ATAK role card</span></header>
      <div class="title"><img src="{dot}" alt=""><h1>{html.escape(role['name'])}</h1></div>
      <p>{html.escape(role['text'])}{stand_down}</p>
      <img class="qr" src="{qr}" alt="">
      <footer>Android only. Scan with the camera, open in ATAK and answer <b>Yes</b>.<br>
      docs.tak.nz &middot; {version}</footer>
    </div>"""


def write_pdf(roles):
    today = datetime.date.today()
    version = f"Version {today.day} {today:%B %Y}"
    sheets = "".join(
        '<section>' + "".join(card(r, version) for r in roles[i:i + 6]) + "</section>"
        for i in range(0, len(roles), 6)
    )
    document = f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  @page {{ size: A4; margin: 0; }}
  * {{ margin: 0; padding: 0; box-sizing: border-box; }}
  body {{ font-family: Archivo, sans-serif; color: #111;
         text-rendering: geometricPrecision;
         -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
  section {{ width: 210mm; height: 296mm; padding: 9mm 10mm; display: grid;
            grid-template-columns: repeat(2, 95mm); grid-template-rows: repeat(3, 92mm);
            break-after: page; overflow: hidden; }}
  .card {{ border: 0.3mm dashed #999; padding: 3mm; display: flex;
          flex-direction: column; align-items: center; text-align: center; }}
  header {{ align-self: stretch; border-bottom: 0.8mm solid #003366; color: #003366; display: flex;
           align-items: center; justify-content: space-between; padding: 0 1mm 1mm; }}
  header img {{ height: 9mm; }}
  header span {{ font-size: 8.5pt; font-weight: 700; }}
  .title {{ display: flex; align-items: center; gap: 2.5mm; margin-top: 2mm; min-height: 11mm; }}
  .title img {{ width: 10mm; height: 10mm; }}
  h1 {{ font-size: 12.5pt; line-height: 1.15; text-align: left; }}
  p {{ font-size: 7.5pt; line-height: 1.25; margin-top: 1mm; min-height: 7mm; }}
  .qr {{ width: 49mm; height: 49mm; }}
  footer {{ font-size: 7pt; line-height: 1.35; color: #333; margin-top: auto; }}
</style></head><body>{sheets}</body></html>"""

    # A file next to the images, so Chromium may load them.
    source = DOCS / "assets" / "downloads" / ".role-cards.html"
    source.write_text(document, encoding="utf-8")
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch()
            page = browser.new_page()
            page.goto(source.as_uri(), wait_until="networkidle")
            page.evaluate("document.fonts.ready")
            page.pdf(path=str(PDF), prefer_css_page_size=True, print_background=True)
            browser.close()
    finally:
        source.unlink()


if __name__ == "__main__":
    found = update_page()
    write_qr_codes(found)
    write_pdf(found)
    print(f"{len(found)} roles: page links, QR codes and {PDF.name} updated")
