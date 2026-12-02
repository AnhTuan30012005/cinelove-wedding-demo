import os
import glob
import re
import urllib.request
import urllib.parse
from concurrent.futures import ThreadPoolExecutor

BASE_DIR = r"F:\web_tinhyeu"
RENDERED_DIR = os.path.join(BASE_DIR, "temp", "templates_rendered")
NEXT_DIR = os.path.join(BASE_DIR, "_next", "static")

files = glob.glob(os.path.join(RENDERED_DIR, "*.html"))
css_files = set()
js_files = set()

for fpath in files:
    with open(fpath, "r", encoding="utf-8", errors="ignore") as f:
        content = f.read()
        css_files.update(re.findall(r'href=[\'"](/_next/static/css/[^\'"]+)[\'"]', content))
        js_files.update(re.findall(r'src=[\'"](/_next/static/chunks/[^\'"]+)[\'"]', content))

print(f"CSS to fetch: {len(css_files)}")
print(f"JS to fetch: {len(js_files)}")

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}

def download_item(rel_path):
    # rel_path is like /_next/static/css/257d145bf11f2697.css?dpl=...
    clean_path = rel_path.split("?")[0] # /_next/static/css/257d145bf11f2697.css
    local_subpath = clean_path.replace("/_next/static/", "") # css/257d145bf11f2697.css or chunks/...
    local_file = os.path.join(NEXT_DIR, local_subpath.replace("/", os.sep))
    
    os.makedirs(os.path.dirname(local_file), exist_ok=True)
    
    if os.path.exists(local_file) and os.path.getsize(local_file) > 100:
        return rel_path, True, "cached"
        
    url = f"https://cinelove.me{rel_path}"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = resp.read()
            with open(local_file, "wb") as f_out:
                f_out.write(data)
            return rel_path, True, f"{len(data)}B"
    except Exception as e:
        return rel_path, False, str(e)

all_items = list(css_files) + list(js_files)
print(f"Total Next.js static assets to fetch: {len(all_items)}")

with ThreadPoolExecutor(max_workers=8) as executor:
    results = list(executor.map(download_item, all_items))

success = [r for r in results if r[1]]
print(f"Downloaded Next.js static assets: {len(success)}/{len(all_items)}")
