import os, sys, subprocess, time, urllib.request

def run_tests():
    print("=" * 65)
    print("  CINELOVE AUTONOMOUS SUITE - AUTOMATED QUALITY ASSURANCE TEST")
    print("=" * 65)
    
    app_dir = 'f:/web_tinhyeu/wedding_app'
    
    # 1. Kiểm tra toàn bộ file bắt buộc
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
        p = os.path.join(app_dir, rf)
        if not os.path.exists(p):
            missing.append(rf)
            print(f"  [FAIL] Missing: {rf}")
        else:
            size_kb = os.path.getsize(p) / 1024
            print(f"  [OK] {rf:36} ({size_kb:7.1f} KB)")
            
    if missing:
        print(f"\n❌ Phát hiện {len(missing)} tệp tin thiếu sót!")
        return False
        
    print(f"\n✅ Đầy đủ {len(required_files)}/33 tệp tin thành phần cốt lõi.")
    
    # 2. Khởi động server nội bộ & kiểm tra HTTP 200
    print("\n[PHASE 2] KIỂM TRA MÁY CHỦ HTTP & PHẢN HỒI (STATUS 200):")
    server = subprocess.Popen(['python', '-m', 'http.server', '3005', '--directory', app_dir], 
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1.5)
    
    pages = [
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
        'manifest.json',
        'sw.js',
        'config.js'
    ]
    
    all_passed = True
    try:
        for pg in pages:
            url = f"http://127.0.0.1:3005/{pg}"
            try:
                with urllib.request.urlopen(url, timeout=5) as resp:
                    status = resp.status
                    content_len = len(resp.read())
                    if status == 200 and content_len > 0:
                        print(f"  [PASS 200] {pg:30} -> {content_len:6} bytes")
                    else:
                        print(f"  [FAIL]     {pg:30} -> Status {status}")
                        all_passed = False
            except Exception as e:
                print(f"  [ERROR]    {pg:30} -> {e}")
                all_passed = False
                
        # 3. Kiểm tra Lightpanda Headless Rendering trên các trang chính
        print("\n[PHASE 3] KIỂM TRA TRÌNH BIÊN DỊCH BROWSER (LIGHTPANDA):")
        for pg in ['portal.html', 'templates.html', 'index.html', 'dashboard.html', 'editor.html']:
            url = f"http://127.0.0.1:3005/{pg}"
            cmd = ['lightpanda', 'fetch', '--dump', 'semantic_tree', url]
            res = subprocess.run(cmd, capture_output=True, text=True, timeout=10)
            if res.returncode == 0 and len(res.stdout) > 1000:
                print(f"  [RENDER OK] {pg:20} -> Semantic Tree: {len(res.stdout):6} chars")
            else:
                print(f"  [RENDER ERR]{pg:20} -> Exit {res.returncode}")
                all_passed = False
                
    finally:
        server.terminate()
        
    print("\n" + "=" * 65)
    if all_passed:
        print("  🎉 TẤT CẢ CÁC BÀI KIỂM THỬ ĐÃ VƯỢT QUA 100% THÀNH CÔNG!")
        print("  Hệ thống sẵn sàng xuất xưởng và triển khai production!")
    else:
        print("  ⚠️ Phát hiện lỗi trong quá trình kiểm thử!")
    print("=" * 65)
    return all_passed

if __name__ == '__main__':
    run_tests()

