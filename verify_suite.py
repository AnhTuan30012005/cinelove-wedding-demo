import os
import sys
import http.server
import socketserver
import threading
import urllib.request
import subprocess
import time

PORT = 8990
WEB_DIR = os.path.join(os.path.dirname(__file__), 'wedding_app')

def phase_1_check_files():
    required_files = [
        'portal.html',
        'templates.html',
        'index.html',
        'dashboard.html',
        'editor.html',
        'led.html',
        'love_story.html',
        'compress.html',
        'tv_backdrop.html',
        'crush.html',
        'birthday.html',
        'apology.html',
        'dreams.html',
        '_headers',
        '_redirects',
        'manifest.json',
        'sw.js',
        'config.js',
        'google_apps_script.js',
        'DEPLOY_GUIDE.md',
        'css/style.css',
        'css/animations.css',
        'assets/fonts/font.css',
        'assets/fonts/SNPro-Regular-vi.woff2',
        'assets/fonts/SNPro-SemiBold-vi.woff2',
        'assets/fonts/SNPro-Bold-vi.woff2',
        'assets/fonts/SNPro-Medium-vi.woff2',
        'assets/images/wax-seal.webp',
        'assets/images/audio-disc.png',
        'assets/images/icon-ring.png',
        'assets/images/icon-cheers.png',
        'assets/images/crop-shape.png',
        'assets/images/hero.webp',
        'assets/images/groom-bride.jpg',
        'assets/music/wedding-song.mp3',
        'js/app.js',
        'js/confetti.js',
        'js/audio.js',
        'js/envelope.js',
        'js/countdown.js',
        'js/rsvp.js'
    ]
    
    missing = []
    print("\n[PHASE 1] KIỂM TRA TỆP TIN TÀI NGUYÊN:")
    for rf in required_files:
        full_p = os.path.join(WEB_DIR, rf)
        if not os.path.exists(full_p):
            missing.append(rf)
            print(f"  [FAIL] Thieu tep: {rf}")
        else:
            sz = os.path.getsize(full_p) / 1024
            print(f"  [OK] {rf:<35} ({sz:6.1f} KB)")
            
    if missing:
        print(f"\n❌ Phase 1 That bai: Thieu {len(missing)} tep.")
        return False
    print(f"\n✅ Đầy đủ {len(required_files)}/{len(required_files)} tệp tin thành phần cốt lõi.")
    return True

def run_http_server():
    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=WEB_DIR, **kwargs)
        def log_message(self, format, *args):
            pass # Suppress logs
            
    with socketserver.TCPServer(("", PORT), QuietHandler) as httpd:
        httpd.serve_forever()

def phase_2_check_http():
    print("\n[PHASE 2] KIỂM TRA MÁY CHỦ HTTP & PHẢN HỒI (STATUS 200):")
    endpoints = [
        'portal.html',
        'templates.html',
        'index.html',
        'index.html?to=Anh+Nam',
        'dashboard.html',
        'editor.html',
        'led.html',
        'love_story.html',
        'compress.html',
        'tv_backdrop.html',
        'crush.html',
        'birthday.html',
        'apology.html',
        'dreams.html',
        'manifest.json',
        'sw.js',
        'config.js'
    ]
    
    failed = []
    for ep in endpoints:
        url = f"http://localhost:{PORT}/{ep}"
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 Lightpanda-Test'})
            with urllib.request.urlopen(req, timeout=5) as response:
                status = response.getcode()
                body = response.read()
                if status == 200 and len(body) > 0:
                    print(f"  [PASS 200] {ep:<30} -> {len(body):6d} bytes")
                else:
                    failed.append((ep, status))
                    print(f"  [FAIL] {ep} tra ve status {status}")
        except Exception as e:
            failed.append((ep, str(e)))
            print(f"  [ERROR] {ep}: {e}")
            
    return len(failed) == 0

def phase_3_check_lightpanda():
    print("\n[PHASE 3] KIỂM TRA TRÌNH BIÊN DỊCH BROWSER (LIGHTPANDA):")
    pages_to_check = ['portal.html', 'templates.html', 'index.html', 'dashboard.html', 'editor.html', 'birthday.html', 'apology.html', 'dreams.html']
    
    failed = []
    for pg in pages_to_check:
        url = f"http://localhost:{PORT}/{pg}"
        cmd = ["lightpanda", "fetch", url, "--dump", "semantic_tree_text", "--wait-ms", "1500"]
        try:
            res = subprocess.run(cmd, capture_output=True, text=True, timeout=12)
            if res.returncode == 0 and len(res.stdout) > 100:
                print(f"  [RENDER OK] {pg:<18} -> Semantic Tree: {len(res.stdout):6d} chars")
            else:
                failed.append(pg)
                print(f"  [RENDER FAIL] {pg} returncode {res.returncode}")
        except Exception as e:
            failed.append(pg)
            print(f"  [RENDER ERR] {pg}: {e}")
            
    return len(failed) == 0

def main():
    print("=================================================================")
    print("  CINELOVE AUTONOMOUS SUITE - AUTOMATED QUALITY ASSURANCE TEST")
    print("=================================================================")
    
    if not phase_1_check_files():
        sys.exit(1)
        
    # Start HTTP Server in background
    srv_thread = threading.Thread(target=run_http_server, daemon=True)
    srv_thread.start()
    time.sleep(1) # Wait for server startup
    
    if not phase_2_check_http():
        print("❌ Phase 2 thất bại!")
        sys.exit(1)
        
    if not phase_3_check_lightpanda():
        print("❌ Phase 3 thất bại!")
        sys.exit(1)
        
    print("\n=================================================================")
    print("  🎉 TẤT CẢ CÁC BÀI KIỂM THỬ ĐÃ VƯỢT QUA 100% THÀNH CÔNG!")
    print("  Hệ thống sẵn sàng xuất xưởng và triển khai production!")
    print("=================================================================")

if __name__ == '__main__':
    main()
