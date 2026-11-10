import os, zipfile

source_dir = 'f:/web_tinhyeu/wedding_app'
output_zip = 'f:/web_tinhyeu/cinelove_wedding_app.zip'

print(f"Creating ZIP archive from {source_dir}...")
with zipfile.ZipFile(output_zip, 'w', zipfile.ZIP_DEFLATED) as zipf:
    for root, dirs, files in os.walk(source_dir):
        for file in files:
            file_path = os.path.join(root, file)
            arcname = os.path.relpath(file_path, source_dir)
            zipf.write(file_path, arcname)

size_mb = os.path.getsize(output_zip) / (1024 * 1024)
print(f"Done! Created {output_zip} ({size_mb:.2f} MB)")

