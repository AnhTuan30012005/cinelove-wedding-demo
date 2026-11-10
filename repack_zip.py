import zipfile, os

zip_path = "cinelove_wedding_app.zip"
src_dir = "wedding_app"

with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk(src_dir):
        for file in files:
            full_path = os.path.join(root, file)
            rel_path = os.path.relpath(full_path, src_dir)
            zipf.write(full_path, rel_path)

print(f"Updated {zip_path}: {os.path.getsize(zip_path) / (1024*1024):.2f} MB")

