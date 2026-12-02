import os
import sys
import json
import time
import urllib.request
import urllib.error
from concurrent.futures import ThreadPoolExecutor, as_completed

BASE_DIR = r"F:\web_tinhyeu"
META_PATH = os.path.join(BASE_DIR, "temp", "metadata", "templates_all.json")
OUT_DIR = os.path.join(BASE_DIR, "temp", "templates_rendered")

os.makedirs(OUT_DIR, exist_ok=True)

with open(META_PATH, "r", encoding="utf-8-sig") as f:
    templates = json.load(f)

print(f"Loaded {len(templates)} templates from metadata.")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
    "Accept-Language": "vi,en-US;q=0.9,en;q=0.8",
}

def fetch_template(item):
    slug = item.get("slug")
    name = item.get("name", slug)
    out_file = os.path.join(OUT_DIR, f"{slug}.html")
    
    # Check if already downloaded and valid
    if os.path.exists(out_file) and os.path.getsize(out_file) > 10000:
        return slug, True, os.path.getsize(out_file), "cached"
        
    url = f"https://cinelove.me/template/iframe/{slug}"
    req = urllib.request.Request(url, headers=HEADERS)
    
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                content = resp.read()
                if len(content) > 5000:
                    with open(out_file, "wb") as f_out:
                        f_out.write(content)
                    return slug, True, len(content), "ok"
        except Exception as e:
            time.sleep(1 + attempt)
            
    return slug, False, 0, "failed"

print("Starting batch download with 8 parallel threads...")
results = []
success_count = 0

with ThreadPoolExecutor(max_workers=8) as executor:
    future_to_slug = {executor.submit(fetch_template, t): t["slug"] for t in templates}
    for future in as_completed(future_to_slug):
        slug, ok, size, status = future.result()
        if ok:
            success_count += 1
            print(f"[{success_count}/{len(templates)}] Downloaded {slug}: {size/1024:.1f} KB ({status})")
        else:
            print(f"[FAIL] {slug}: could not download")

print("="*60)
print(f"Download completed: {success_count}/{len(templates)} templates saved to {OUT_DIR}")
