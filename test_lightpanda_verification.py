import http.server
import socketserver
import threading
import subprocess
import time
import json
import os

PORT = 8999
DIRECTORY = "wedding_app"

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    def log_message(self, format, *args):
        pass # suppress logs

def run_server():
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        httpd.serve_forever()

# Start HTTP server in background thread
server_thread = threading.Thread(target=run_server, daemon=True)
server_thread.start()
time.sleep(1)

print(f"HTTP Server started on http://localhost:{PORT}")

# Test index.html with Lightpanda
print("\n--- TEST 1: Lightpanda dump semantic tree of index.html ---")
cmd_index = ["lightpanda", "fetch", f"http://localhost:{PORT}/index.html", "--dump", "semantic_tree_text", "--wait-ms", "1500"]
res_index = subprocess.run(cmd_index, capture_output=True, text=True)
print("Index returncode:", res_index.returncode)
print("Index semantic tree preview (first 1000 chars):")
print(res_index.stdout[:1000])

# Test templates.html with Lightpanda
print("\n--- TEST 2: Lightpanda dump semantic tree of templates.html ---")
cmd_tpl = ["lightpanda", "fetch", f"http://localhost:{PORT}/templates.html", "--dump", "semantic_tree_text", "--wait-ms", "1500"]
res_tpl = subprocess.run(cmd_tpl, capture_output=True, text=True)
print("Templates returncode:", res_tpl.returncode)
print("Templates semantic tree preview (first 1000 chars):")
print(res_tpl.stdout[:1000])

