import http.server, socketserver, threading, subprocess, time

PORT = 9001
DIRECTORY = "wedding_app"

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    def log_message(self, format, *args):
        pass

server_thread = threading.Thread(target=lambda: socketserver.TCPServer(("", PORT), Handler).serve_forever(), daemon=True)
server_thread.start()
time.sleep(1)

cmd = ["lightpanda", "fetch", f"http://localhost:{PORT}/index.html", "--dump", "semantic_tree_text", "--wait-ms", "1500"]
res = subprocess.run(cmd, capture_output=True, text=True)

lines = res.stdout.splitlines()
print(f"Total lines in semantic tree: {len(lines)}")
for i, line in enumerate(lines):
    if any(k in line.lower() for k in ['lời chúc', 'mừng cưới', 'chia sẻ', 'hoa bay', 'chỉ đường', 'quà mừng']):
        print(f"Line {i}: {line}")

