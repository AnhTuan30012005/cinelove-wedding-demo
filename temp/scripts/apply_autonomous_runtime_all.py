import os
import glob
import re

rendered_dir = r"F:\web_tinhyeu\temp\templates_rendered"
files = glob.glob(os.path.join(rendered_dir, "*.html"))
files = [f for f in files if not f.endswith("-test.html") and not f.endswith("-clean.html")]

print(f"Upgrading Autonomous Runtime Engine to v2 across {len(files)} templates...")

autonomous_engine_v2 = """
<style id="cinelove-autonomous-styles">
  /* 1. Eliminate Next.js SSR white loading splash screen */
  .absolute.inset-0.bg-white.z-50,
  div[style*="z-index: 50"][style*="background-color: rgb(255, 255, 255)"] { 
    display: none !important; 
  }

  /* 2. Responsive mobile auto-scaler (500px base canvas -> 100% viewport width) */
  @media (max-width: 499px) {
    #app-view-index {
      width: 100vw !important;
      max-width: 100vw !important;
      overflow-x: hidden !important;
    }
  }

  /* 3. Smooth reveal animations for all invitation sections */
  [data-transition-key] {
    transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) !important;
  }
  [data-transition-key].in-view {
    opacity: 1 !important;
    transform: none !important;
  }

  /* 4. Intro fadeout animation */
  .ip-opening-container.hidden-intro {
    opacity: 0 !important;
    pointer-events: none !important;
    transition: opacity 0.7s ease-out !important;
  }

  /* 5. Ensure root container scroll is active */
  #app-view-index, [data-autoscroll-root] {
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }

  /* Personalized guest banner inside template */
  .cl-guest-banner {
    background: linear-gradient(135deg, rgba(128, 20, 43, 0.95), rgba(200, 40, 70, 0.95));
    color: #fff;
    padding: 8px 16px;
    font-size: 13px;
    font-weight: 600;
    text-align: center;
    position: sticky;
    top: 0;
    z-index: 9999;
    box-shadow: 0 2px 10px rgba(0,0,0,0.25);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    letter-spacing: 0.5px;
  }
</style>
<script id="cinelove-autonomous-engine">
(function() {
  function initAutonomous() {
    // 1. Remove loading spinners
    document.querySelectorAll(".absolute.inset-0.bg-white.z-50").forEach(function(el) {
      el.remove();
    });

    // 2. Responsive canvas scaler for 500px base
    function scaleCanvas() {
      var root = document.getElementById("root-page-container");
      if (!root) return;
      var winW = window.innerWidth;
      if (winW < 500 && winW > 250) {
        var scale = winW / 500;
        root.style.transformOrigin = "top left";
        root.style.transform = "scale(" + scale + ")";
        var baseH = parseFloat(root.getAttribute("data-base-height")) || parseFloat(root.style.height) || root.offsetHeight;
        if (!root.getAttribute("data-base-height")) {
          root.setAttribute("data-base-height", baseH);
        }
        if (root.parentElement) {
          root.parentElement.style.height = (baseH * scale) + "px";
          root.parentElement.style.overflowX = "hidden";
        }
      } else {
        root.style.transform = "none";
      }
    }
    window.addEventListener("resize", scaleCanvas);
    scaleCanvas();

    // 3. IntersectionObserver for scroll-reveal animations
    var animEls = document.querySelectorAll("[data-transition-key]");
    if (window.IntersectionObserver) {
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            entry.target.style.opacity = "1";
            entry.target.style.transform = "none";
          }
        });
      }, { threshold: 0.08 });

      animEls.forEach(function(el) { observer.observe(el); });
    }

    // Force reveal top elements immediately
    Array.from(animEls).slice(0, 10).forEach(function(el) {
      el.classList.add("in-view");
      el.style.opacity = "1";
      el.style.transform = "none";
    });

    // 4. Intro & Music Trigger
    var intro = document.querySelector(".ip-opening-container");
    var skipBtn = document.querySelector(".ip-skip-btn");
    var audioEl = document.querySelector("audio");

    function dismissIntro() {
      if (intro && !intro.classList.contains("hidden-intro")) {
        intro.classList.add("hidden-intro");
        setTimeout(function() {
          if (intro.parentNode) intro.parentNode.removeChild(intro);
        }, 700);
      }
      if (audioEl && audioEl.paused) {
        audioEl.play().catch(function() {});
      }
    }

    if (skipBtn) skipBtn.addEventListener("click", dismissIntro);
    if (intro) intro.addEventListener("click", dismissIntro);

    // 5. Music toggle button
    var audioBtn = document.getElementById("audio-control-wrapper");
    if (audioBtn && audioEl) {
      audioBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        if (audioEl.paused) {
          audioEl.play().catch(function() {});
          audioBtn.classList.remove("paused");
        } else {
          audioEl.pause();
          audioBtn.classList.add("paused");
        }
      });
    }

    // 6. Handle parent PostMessage (Audio Switcher & Guest Personalization)
    window.addEventListener("message", function(e) {
      if (!e.data) return;
      
      // CHANGE_AUDIO
      if (e.data.type === "CHANGE_AUDIO" && e.data.file) {
        var a = document.querySelector("audio");
        if (a) {
          a.src = "../../temp/mp3/" + e.data.file;
          a.play().catch(function() {});
          if (audioBtn) audioBtn.classList.remove("paused");
        }
      }

      // CHANGE_GUEST
      if (e.data.type === "CHANGE_GUEST" && e.data.name) {
        var banner = document.getElementById("clGuestBanner");
        if (!banner) {
          banner = document.createElement("div");
          banner.id = "clGuestBanner";
          banner.className = "cl-guest-banner";
          document.body.insertBefore(banner, document.body.firstChild);
        }
        banner.innerHTML = "💌 Kính mời: <strong>" + e.data.name + "</strong> đến chung vui cùng gia đình!";
      }
    });

    // Check URL param ?to=... on direct open
    try {
      var urlParams = new URLSearchParams(window.location.search);
      var guestParam = urlParams.get("to");
      if (guestParam) {
        var b = document.createElement("div");
        b.id = "clGuestBanner";
        b.className = "cl-guest-banner";
        b.innerHTML = "💌 Kính mời: <strong>" + decodeURIComponent(guestParam) + "</strong> đến chung vui cùng gia đình!";
        document.body.insertBefore(b, document.body.firstChild);
      }
    } catch(_) {}

    // 7. Interactive RSVP & Wishes mock
    document.querySelectorAll("form").forEach(function(form) {
      form.addEventListener("submit", function(e) {
        e.preventDefault();
        alert("✨ Cảm ơn bạn! Thông tin đã được ghi nhận thành công.");
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAutonomous);
  } else {
    initAutonomous();
  }
})();
</script>
"""

count = 0
for fpath in files:
    with open(fpath, "r", encoding="utf-8", errors="ignore") as f:
        html = f.read()

    # Remove previous injected engine if present
    html = re.sub(r'<style id="cinelove-autonomous-styles">.*?</style>', '', html, flags=re.DOTALL)
    html = re.sub(r'<script id="cinelove-autonomous-engine">.*?</script>', '', html, flags=re.DOTALL)
    html = re.sub(r'<style>\s*/\* 1\. Eliminate Next\.js SSR white loading splash screen \*/.*?</script>', '', html, flags=re.DOTALL)

    # Strip any stray Next.js chunk scripts
    html = re.sub(r'<script\b[^>]*src=[\'"][^\'"]*chunk[^\'"]*[\'"][^>]*>.*?</script>', '', html)
    html = re.sub(r'<script\b[^>]*src=[\'"][^\'"]*webpack[^\'"]*[\'"][^>]*>.*?</script>', '', html)

    # Inject v2
    if "</head>" in html:
        html = html.replace("</head>", autonomous_engine_v2 + "\n</head>")
    else:
        html = autonomous_engine_v2 + html

    with open(fpath, "w", encoding="utf-8") as f:
        f.write(html)
    count += 1

print(f"Successfully upgraded Autonomous Runtime v2 to all {count} templates!")
