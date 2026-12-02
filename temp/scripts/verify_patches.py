import glob
import re

files = glob.glob(r"F:\web_tinhyeu\temp\templates_rendered\*.html")
print(f"Total template files: {len(files)}")

clean_count = 0
for fpath in files:
    with open(fpath, "r", encoding="utf-8") as f:
        html = f.read()
    chunk_scripts = re.findall(r'<script\b[^>]*src=[\'"][^\'"]*chunk[^\'"]*[\'"]', html)
    has_engine = "initAutonomous" in html
    if len(chunk_scripts) == 0 and has_engine:
        clean_count += 1

print(f"Verified templates completely clean & autonomous: {clean_count}/{len(files)}")

