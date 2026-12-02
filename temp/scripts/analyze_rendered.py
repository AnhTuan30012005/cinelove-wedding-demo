import os
import glob
import re

files = glob.glob(r"F:\web_tinhyeu\temp\templates_rendered\*.html")
print(f"Total rendered HTML files: {len(files)}")

css_files = set()
js_files = set()
asset_urls = set()

for fpath in files:
    with open(fpath, "r", encoding="utf-8", errors="ignore") as f:
        content = f.read()
        css_files.update(re.findall(r'href=[\'"](/_next/static/css/[^\'"]+)[\'"]', content))
        js_files.update(re.findall(r'src=[\'"](/_next/static/chunks/[^\'"]+)[\'"]', content))
        asset_urls.update(re.findall(r'https://assets\.cinelove\.me/[^\'"\s\)]+', content))

print(f"Unique Next.js CSS files: {len(css_files)}")
print(f"Unique Next.js JS chunk files: {len(js_files)}")
print(f"Unique assets.cinelove.me URLs referenced: {len(asset_urls)}")
