#!/usr/bin/env python3
"""VIAFA standart mailing derleyicisi.  Kullanım: python3 build.py <kampanya-slug>
Girdi: campaigns/<slug>.json + components/*.html
Çıktı: ../../public/mailing/<slug>.html"""
import json, re, sys
from html import escape
from pathlib import Path
from urllib.parse import quote

HERE = Path(__file__).resolve().parent
PUBLIC = HERE.parents[1] / "public" / "mailing"
ASSETS = "https://expoviafair.com/mailing/assets"

def participants(d, slug):
    """Firma logoları (3 sütun). Kampanyada "participants" yoksa bölüm hiç çıkmaz."""
    firms = d.get("participants") or []
    if not firms:
        return ""
    rows = []
    for i in range(0, len(firms), 3):
        part = firms[i:i + 3]
        cells = "".join(
            f'<td width="{100 // len(part)}%" align="center" valign="middle" style="padding:4px;border:1px solid #eceae6;">'
            f'<img src="{ASSETS}/{slug}/logos/{f}" width="150" alt="{escape(n)}" '
            'style="display:block;width:100%;max-width:150px;height:auto;margin:0 auto;font-size:12px;"></td>'
            for f, n in part)
        rows.append(f'<table role="presentation" align="center" width="{len(part) * 100 // 3}%" cellpadding="0" cellspacing="0" border="0" '
                    f'bgcolor="#ffffff" style="margin:0 auto;background-color:#ffffff;border-collapse:collapse;table-layout:fixed;"><tr>{cells}</tr></table>')
    return ('<!-- FUAR: KATILIMCI FİRMA LOGOLARI -->\n'
            '<tr><td class="px" style="padding:8px 32px 22px;font-family:Arial,Helvetica,sans-serif;color:#2b2d31;">\n'
            f'<h2 style="margin:0 0 12px;font-size:18px;line-height:24px;color:#861630;">{d["participants_title"]}</h2>\n'
            + "\n".join(rows) +
            f'\n<p style="margin:10px 0 0;font-size:12px;line-height:17px;color:#6b6d72;">{d["participants_note"]}</p>\n'
            '</td></tr>\n')

def build(slug):
    d = json.loads((HERE / "campaigns" / f"{slug}.json").read_text(encoding="utf-8"))
    ctx = {k: v for k, v in d.items() if isinstance(v, str)}
    ctx["assets"] = ASSETS
    ctx["cta_mailto"] = f"mailto:{d['contact_email']}?subject={quote(d['cta_subject'])}"
    ctx["fair_logo_block"] = (
        f'<img src="{ASSETS}/{slug}/{d["fair_logo"]}" width="200" alt="{escape(d["fair_name"])}" '
        'style="display:block;width:200px;height:auto;margin:0 auto 12px;">\n' if d.get("fair_logo") else "")
    ctx["intro_html"] = "\n".join(f'<p style="margin:0 0 14px;">{p}</p>' for p in d["intro"])
    ctx["benefits_rows"] = "\n".join(
        f'<tr><td valign="top" style="padding:0 0 12px;border-left:3px solid #861630;"><div style="padding-left:12px;font-size:14px;line-height:21px;"><strong>{t}</strong><br>{s}</div></td></tr>'
        '<tr><td height="8" style="height:8px;font-size:0;line-height:0;">&nbsp;</td></tr>' for t, s in d["benefits"])
    ctx["sector_rows"] = "\n".join(
        f'<tr><td width="18" valign="top" style="width:18px;padding:7px 0;border-bottom:1px solid #eceae6;color:#861630;font-size:12px;line-height:20px;">&#9632;</td>'
        f'<td style="padding:7px 0;border-bottom:1px solid #eceae6;font-size:14px;line-height:20px;">{s}</td></tr>' for s in d["sectors"])
    ctx["stat_cells"] = "\n".join(
        f'<td width="33%" align="center" valign="top" style="padding:0 2px;"><div class="num" style="font-size:28px;line-height:34px;font-weight:bold;color:#ffffff;white-space:nowrap;">{n}</div>'
        f'<div style="font-size:12px;line-height:16px;color:#e3e4e6;">{l}</div></td>' for n, l in d["stats"])
    ctx["phone_links"] = " &middot; ".join(
        f'<a href="tel:{t}" style="color:#861630;text-decoration:none;white-space:nowrap;">{s}</a>' for t, s in d["phones"])
    ctx["participants_block"] = participants(d, slug)
    html = "".join(p.read_text(encoding="utf-8") for p in sorted((HERE / "components").glob("*.html")))
    def sub(m):
        if m.group(1) not in ctx:
            raise SystemExit(f"Eksik alan: {m.group(1)}")
        return ctx[m.group(1)]
    html = re.sub(r"\[\[(\w+)\]\]", sub, html)
    PUBLIC.mkdir(parents=True, exist_ok=True)
    out = PUBLIC / f"{slug}.html"
    out.write_text(html, encoding="utf-8")
    missing = [u for u in re.findall(r'src="([^"]+)"', html)
               if not (PUBLIC / "assets" / u.removeprefix(ASSETS + "/")).is_file()]
    if missing:
        raise SystemExit(f"Eksik görsel: {missing}")
    print(f"{out} · {len(html.encode())} bayt · {len(re.findall('<img', html))} görsel")

if __name__ == "__main__":
    build(sys.argv[1] if len(sys.argv) > 1 else "contech-vietnam-2027")
