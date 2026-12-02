import os
import glob

rendered_dir = r"F:\web_tinhyeu\temp\templates_rendered"
files = glob.glob(os.path.join(rendered_dir, "*.html"))

patched_count = 0
for fpath in files:
    with open(fpath, "r", encoding="utf-8", errors="ignore") as f:
        html = f.read()
    
    # Replace absolute /_next/static with relative ../../_next/static
    new_html = html.replace('href="/_next/static/', 'href="../../_next/static/')
    new_html = new_html.replace('src="/_next/static/', 'src="../../_next/static/')
    
    if new_html != html:
        with open(fpath, "w", encoding="utf-8") as f:
            f.write(new_html)
        patched_count += 1

print(f"Patched {patched_count}/{len(files)} rendered template files with relative paths.")
