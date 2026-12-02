# -*- coding: utf-8 -*-
"""
Generator script to build the complete, autonomous CineLove Master Portal
with all 109 templates, smart filters (VIP, Free, Top Usage), and interactive phone simulator.
"""

import json
import os

TEMPLATES_JSON_PATH = r"F:\web_tinhyeu\temp\metadata\templates_all.json"
OUTPUT_HTML_PATH = r"F:\web_tinhyeu\index.html"

with open(TEMPLATES_JSON_PATH, "r", encoding="utf-8-sig") as f:
    templates_raw = json.load(f)

# Sanitize and normalize templates data
clean_templates = []
for t in templates_raw:
    raw_type = t.get("templateType")
    # On CineLove, both 'premium' and 'basic' are paid VIP tiers (51 templates total)
    is_vip = raw_type in ["premium", "basic"]
    tpl_type = "premium" if raw_type == "premium" else ("basic" if raw_type == "basic" else "free")

    clean_templates.append({
        "id": t.get("id", ""),
        "code": t.get("templateCode", "C00"),
        "name": t.get("templateName", "Thiệp cưới tinh tế"),
        "type": tpl_type,
        "isVip": is_vip,
        "slug": t.get("slug", ""),
        "desc": t.get("description", "Mẫu thiệp cưới số hiện đại với đầy đủ bản đồ, lịch trình, nhạc nền và phong bì mở thiệp."),
        "usage": t.get("usageCount", 0),
        "views": t.get("viewCount", 0),
        "favs": t.get("favoriteCount", 0),
        "thumb": t.get("thumbnail") or t.get("longThumbnail") or "",
        "longThumb": t.get("longThumbnail") or t.get("thumbnail") or "",
        "date": t.get("createdAt", "2026-01-01")
    })

# Sort by usage descending initially
clean_templates.sort(key=lambda x: x["usage"], reverse=True)

templates_json_str = json.dumps(clean_templates, ensure_ascii=False)

html_template = f'''<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kho 109 Mẫu Thiệp Cưới Online Toàn Năng | CineLove VIP Studio</title>
  
  <!-- Fonts -->
  <link rel="stylesheet" href="temp/fonts/sn-pro/font.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  
  <style>
    :root {{
      --primary: #80142b;
      --primary-hover: #671022;
      --primary-light: #fbebee;
      --gold: #c5a059;
      --gold-hover: #b08d47;
      --gold-light: #faf5ec;
      --gold-gradient: linear-gradient(135deg, #c5a059 0%, #dfba73 50%, #b08d47 100%);
      --bg: #faf7f2;
      --card-bg: #ffffff;
      --text: #2c2825;
      --muted: #756d65;
      --border: #ede6dc;
      --radius-sm: 8px;
      --radius-md: 14px;
      --radius-lg: 20px;
      --radius-full: 9999px;
      --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.04);
      --shadow-md: 0 8px 24px rgba(0, 0, 0, 0.06);
      --shadow-lg: 0 16px 40px rgba(0, 0, 0, 0.12);
      --font-display: "Cormorant Garamond", Georgia, serif;
      --font-sans: "CineLove SN Pro", "Montserrat", system-ui, sans-serif;
    }}

    * {{
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }}

    body {{
      background-color: var(--bg);
      color: var(--text);
      font-family: var(--font-sans);
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }}

    /* Header Nav */
    .header-nav {{
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(250, 247, 242, 0.95);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
      padding: 12px 28px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }}

    .brand-wrap {{
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: var(--text);
    }}

    .brand-symbol {{
      width: 36px;
      height: 36px;
      background: var(--primary);
      color: #fff;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 1.2rem;
      box-shadow: 0 4px 12px rgba(128, 20, 43, 0.28);
    }}

    .brand-text {{
      display: flex;
      flex-direction: column;
    }}

    .brand-title {{
      font-family: var(--font-display);
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--primary);
      line-height: 1.1;
      letter-spacing: 0.5px;
    }}

    .brand-badge-vip {{
      font-size: 0.68rem;
      font-weight: 700;
      color: var(--gold-hover);
      text-transform: uppercase;
      letter-spacing: 1px;
    }}

    .header-stats {{
      display: flex;
      align-items: center;
      gap: 16px;
      background: #fff;
      padding: 6px 16px;
      border-radius: var(--radius-full);
      border: 1px solid var(--border);
      font-size: 0.82rem;
      box-shadow: var(--shadow-sm);
    }}

    .stat-item {{
      display: flex;
      align-items: center;
      gap: 6px;
    }}

    .stat-item strong {{
      color: var(--primary);
    }}

    .header-menu {{
      display: flex;
      align-items: center;
      gap: 4px;
      flex-wrap: nowrap;
    }}

    .nav-link {{
      color: var(--text);
      text-decoration: none;
      padding: 7px 11px;
      border-radius: var(--radius-full);
      font-size: 0.83rem;
      font-weight: 600;
      white-space: nowrap;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }}

    .nav-link:hover {{
      color: var(--primary);
      background: rgba(128, 20, 43, 0.06);
    }}

    .nav-link.active {{
      color: var(--primary);
      background: var(--gold-light);
      border: 1px solid rgba(197, 160, 89, 0.4);
    }}

    .header-actions {{
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }}

    .btn-action-led {{
      background: linear-gradient(135deg, #1f1b2c, #0d0a14);
      color: var(--gold-light);
      border: 1px solid var(--gold);
      padding: 8px 15px;
      border-radius: var(--radius-full);
      font-size: 0.83rem;
      font-weight: 700;
      text-decoration: none;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.2s ease;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }}

    .btn-action-led:hover {{
      background: linear-gradient(135deg, #2d2640, #151121);
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(197, 160, 89, 0.35);
      color: #fff;
    }}

    .btn-action-nav {{
      background: var(--primary);
      color: #fff;
      padding: 8px 15px;
      border-radius: var(--radius-full);
      font-size: 0.83rem;
      font-weight: 600;
      text-decoration: none;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.2s ease;
      box-shadow: 0 3px 10px rgba(128, 20, 43, 0.2);
    }}

    .btn-action-nav:hover {{
      background: var(--primary-hover);
      transform: translateY(-1px);
      box-shadow: 0 5px 15px rgba(128, 20, 43, 0.3);
    }}

    /* Hero Banner */
    .hero-banner {{
      text-align: center;
      padding: 48px 20px 24px;
      max-width: 920px;
      margin: 0 auto;
    }}

    .hero-pill {{
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: var(--gold-light);
      border: 1px solid rgba(197, 160, 89, 0.4);
      color: var(--gold-hover);
      padding: 6px 18px;
      border-radius: var(--radius-full);
      font-size: 0.82rem;
      font-weight: 600;
      margin-bottom: 16px;
      box-shadow: 0 2px 6px rgba(197, 160, 89, 0.1);
    }}

    .hero-title {{
      font-family: var(--font-display);
      font-size: 3rem;
      font-weight: 700;
      color: var(--primary);
      margin-bottom: 12px;
      letter-spacing: -0.5px;
      line-height: 1.15;
    }}

    .hero-sub {{
      font-size: 1.05rem;
      color: var(--muted);
      max-width: 720px;
      margin: 0 auto;
      line-height: 1.6;
    }}

    /* Filter & Control Bar */
    .controls-container {{
      max-width: 1360px;
      margin: 28px auto 0;
      padding: 0 24px;
    }}

    .filter-card {{
      background: #fff;
      border-radius: var(--radius-lg);
      border: 1px solid var(--border);
      padding: 16px 20px;
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }}

    .filter-row-top {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 14px;
    }}

    /* Main Category Filter Pills */
    .filter-pills {{
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }}

    .pill-btn {{
      background: transparent;
      border: 1px solid var(--border);
      color: var(--muted);
      padding: 8px 18px;
      border-radius: var(--radius-full);
      font-size: 0.88rem;
      font-weight: 500;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.2s ease;
    }}

    .pill-btn:hover {{
      border-color: var(--gold);
      color: var(--text);
      background: #faf6f0;
    }}

    .pill-btn.active {{
      background: var(--primary);
      border-color: var(--primary);
      color: #fff;
      box-shadow: 0 3px 10px rgba(128, 20, 43, 0.25);
    }}

    .pill-btn.active .pill-count {{
      background: rgba(255, 255, 255, 0.25);
      color: #fff;
    }}

    .pill-count {{
      background: #eee8e0;
      color: var(--muted);
      padding: 2px 7px;
      border-radius: var(--radius-full);
      font-size: 0.72rem;
      font-weight: 600;
    }}

    /* Search & Sort Group */
    .search-sort-group {{
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }}

    .search-input-box {{
      position: relative;
      display: flex;
      align-items: center;
    }}

    .search-input-box svg {{
      position: absolute;
      left: 14px;
      color: var(--muted);
      pointer-events: none;
    }}

    .search-input {{
      padding: 9px 16px 9px 40px;
      border-radius: var(--radius-full);
      border: 1px solid var(--border);
      font-size: 0.88rem;
      font-family: inherit;
      width: 285px;
      background: #fbf9f6;
      transition: all 0.2s ease;
    }}

    .search-input:focus {{
      outline: none;
      border-color: var(--gold);
      background: #fff;
      box-shadow: 0 0 0 3px rgba(197, 160, 89, 0.15);
      width: 315px;
    }}

    .sort-select {{
      padding: 9px 18px;
      border-radius: var(--radius-full);
      border: 1px solid var(--border);
      font-size: 0.88rem;
      font-family: inherit;
      background: #fbf9f6;
      color: var(--text);
      cursor: pointer;
      outline: none;
      transition: all 0.2s ease;
    }}

    .sort-select:focus {{
      border-color: var(--gold);
      background: #fff;
    }}

    /* Quick Trend Tags */
    .trend-tags-bar {{
      display: flex;
      align-items: center;
      gap: 10px;
      padding-top: 10px;
      border-top: 1px dashed var(--border);
      flex-wrap: wrap;
      font-size: 0.84rem;
    }}

    .trend-label {{
      color: var(--gold-hover);
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 6px;
    }}

    .trend-tag {{
      background: #f8f4ed;
      border: 1px solid #ebdcc5;
      color: #634d28;
      padding: 4px 12px;
      border-radius: var(--radius-full);
      cursor: pointer;
      font-size: 0.8rem;
      font-weight: 500;
      transition: all 0.2s ease;
    }}

    .trend-tag:hover, .trend-tag.active {{
      background: var(--gold);
      color: #fff;
      border-color: var(--gold);
    }}

    /* Template Grid */
    .grid-container {{
      max-width: 1360px;
      margin: 28px auto 60px;
      padding: 0 24px;
    }}

    .grid-info-bar {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      font-size: 0.9rem;
      color: var(--muted);
    }}

    .templates-grid {{
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 28px;
    }}

    /* Card Item */
    .template-card {{
      background: var(--card-bg);
      border-radius: var(--radius-md);
      border: 1px solid var(--border);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
      position: relative;
    }}

    .template-card:hover {{
      transform: translateY(-6px);
      box-shadow: var(--shadow-lg);
      border-color: rgba(197, 160, 89, 0.45);
    }}

    .card-thumb-wrap {{
      position: relative;
      width: 100%;
      height: 380px;
      overflow: hidden;
      background: #f0ebe1;
      cursor: pointer;
    }}

    .card-thumb-img {{
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }}

    .template-card:hover .card-thumb-img {{
      transform: scale(1.05);
    }}

    /* Card Floating Badges */
    .badge-code {{
      position: absolute;
      top: 14px;
      left: 14px;
      background: rgba(44, 40, 37, 0.85);
      backdrop-filter: blur(8px);
      color: #fff;
      padding: 4px 10px;
      border-radius: var(--radius-sm);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.5px;
      z-index: 2;
    }}

    .badge-vip {{
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(24, 20, 18, 0.82);
      backdrop-filter: blur(8px);
      color: #f7dc9c;
      padding: 4px 10px;
      border-radius: var(--radius-full);
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.3px;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      border: 1px solid rgba(223, 186, 115, 0.45);
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
      z-index: 2;
    }}

    .badge-free {{
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(8px);
      color: #2b2522;
      padding: 4px 10px;
      border-radius: var(--radius-full);
      font-size: 0.72rem;
      font-weight: 700;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
      z-index: 2;
    }}

    /* Overlay Hover Action */
    .card-hover-overlay {{
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(20, 15, 12, 0.82) 0%, rgba(20, 15, 12, 0.2) 60%, transparent 100%);
      opacity: 0;
      transition: opacity 0.3s ease;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 20px;
      gap: 10px;
      z-index: 3;
    }}

    .template-card:hover .card-hover-overlay {{
      opacity: 1;
    }}

    .btn-preview-card {{
      background: #fff;
      color: var(--primary);
      border: none;
      padding: 10px 18px;
      border-radius: var(--radius-full);
      font-size: 0.88rem;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: transform 0.2s ease, background 0.2s ease;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }}

    .btn-preview-card:hover {{
      background: var(--gold-light);
      color: var(--primary-hover);
      transform: scale(1.02);
    }}

    .btn-open-full-card {{
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(8px);
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.4);
      padding: 8px 16px;
      border-radius: var(--radius-full);
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: background 0.2s;
    }}

    .btn-open-full-card:hover {{
      background: rgba(255, 255, 255, 0.35);
    }}

    /* Card Content */
    .card-body {{
      padding: 18px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }}

    .card-meta-stats {{
      display: flex;
      align-items: center;
      gap: 14px;
      font-size: 0.8rem;
      color: var(--muted);
      margin-bottom: 8px;
    }}

    .stat-badge {{
      display: flex;
      align-items: center;
      gap: 4px;
    }}

    .stat-badge.hot {{
      color: #d9480f;
      font-weight: 600;
    }}

    .card-title {{
      font-family: var(--font-display);
      font-size: 1.35rem;
      font-weight: 700;
      color: var(--text);
      line-height: 1.25;
      margin-bottom: 8px;
    }}

    .card-desc {{
      font-size: 0.85rem;
      color: var(--muted);
      line-height: 1.5;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-bottom: 16px;
      flex: 1;
    }}

    .card-footer {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid var(--border);
      padding-top: 12px;
      margin-top: auto;
    }}

    .btn-fav {{
      background: transparent;
      border: none;
      cursor: pointer;
      color: #999;
      font-size: 1.2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s, color 0.2s;
    }}

    .btn-fav:hover {{
      transform: scale(1.2);
    }}

    .btn-fav.active {{
      color: #e03131;
    }}

    .btn-card-text-preview {{
      color: var(--primary);
      background: transparent;
      border: none;
      font-weight: 600;
      font-size: 0.86rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
    }}

    .btn-card-text-preview:hover {{
      text-decoration: underline;
    }}

    /* ==========================================================================
       PHONE SIMULATOR MODAL (INTERACTIVE PREVIEW)
       ========================================================================== */
    .simulator-modal-backdrop {{
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(18, 14, 11, 0.82);
      backdrop-filter: blur(12px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
      opacity: 0;
      transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }}

    .simulator-modal-backdrop.active {{
      display: flex;
      opacity: 1;
    }}

    .simulator-modal-box {{
      background: #1e1916;
      border-radius: 28px;
      width: 100%;
      max-width: 1100px;
      height: 90vh;
      max-height: 860px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
    }}

    /* Simulator Header */
    .sim-header {{
      padding: 14px 24px;
      background: #2a231f;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      color: #fff;
    }}

    .sim-header-left {{
      display: flex;
      align-items: center;
      gap: 12px;
    }}

    .sim-code-pill {{
      background: var(--gold-gradient);
      color: #fff;
      font-weight: 700;
      font-size: 0.8rem;
      padding: 3px 10px;
      border-radius: var(--radius-sm);
    }}

    .sim-title {{
      font-family: var(--font-display);
      font-size: 1.35rem;
      font-weight: 700;
      color: #fff;
    }}

    .sim-header-controls {{
      display: flex;
      align-items: center;
      gap: 12px;
    }}

    .sim-device-pills {{
      display: flex;
      background: rgba(0, 0, 0, 0.35);
      border-radius: var(--radius-full);
      padding: 3px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }}

    .device-btn {{
      background: transparent;
      border: none;
      color: #aaa;
      padding: 5px 14px;
      border-radius: var(--radius-full);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }}

    .device-btn.active {{
      background: var(--primary);
      color: #fff;
    }}

    .btn-sim-close {{
      background: rgba(255, 255, 255, 0.1);
      border: none;
      color: #fff;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
      transition: background 0.2s;
    }}

    .btn-sim-close:hover {{
      background: rgba(255, 255, 255, 0.25);
    }}

    /* Simulator Body */
    .sim-body {{
      display: flex;
      flex: 1;
      overflow: hidden;
      background: #14100e;
    }}

    /* Center Stage for Phone Frame */
    .sim-stage {{
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      overflow: auto;
    }}

    /* Phone Shell (iPhone Mockup) */
    .phone-mockup-frame {{
      width: 390px;
      height: 740px;
      background: #000;
      border-radius: 46px;
      border: 10px solid #2d2621;
      box-shadow: 0 0 0 2px #443a33, 0 20px 50px rgba(0, 0, 0, 0.6);
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }}

    /* Dynamic Island Top Bezel (sits cleanly above iframe without overlapping content) */
    .phone-dynamic-island {{
      flex-shrink: 0;
      width: 100%;
      height: 34px;
      background: #14100e;
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      z-index: 10;
    }}

    .phone-notch-pill {{
      width: 102px;
      height: 22px;
      background: #000;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0 8px;
      border: 1px solid rgba(255, 255, 255, 0.08);
    }}

    .island-camera {{
      width: 9px;
      height: 9px;
      background: #1a1a24;
      border-radius: 50%;
      border: 2px solid #0d0d12;
    }}

    .sim-iframe {{
      width: 100%;
      flex: 1;
      min-height: 0;
      border: none;
      background: #fff;
    }}

    /* Sidebar Controls Inside Simulator */
    .sim-sidebar {{
      width: 340px;
      background: #231d1a;
      border-left: 1px solid rgba(255, 255, 255, 0.08);
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      overflow-y: auto;
      color: #eee;
    }}

    .sim-section-title {{
      font-size: 0.84rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--gold);
      font-weight: 700;
      margin-bottom: 8px;
    }}

    .control-box {{
      background: rgba(0, 0, 0, 0.25);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-md);
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }}

    .control-label {{
      font-size: 0.82rem;
      color: #aaa;
    }}

    .sim-input {{
      width: 100%;
      padding: 8px 12px;
      border-radius: var(--radius-sm);
      border: 1px solid rgba(255, 255, 255, 0.15);
      background: rgba(0, 0, 0, 0.4);
      color: #fff;
      font-size: 0.86rem;
      font-family: inherit;
    }}

    .sim-input:focus {{
      outline: none;
      border-color: var(--gold);
    }}

    .sim-source-toggle {{
      display: flex;
      flex-direction: column;
      gap: 8px;
    }}

    .btn-mobile-menu {{
      display: none;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 38px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: #fff;
      color: var(--text);
      cursor: pointer;
    }}

    .mobile-drawer {{
      display: none;
      position: fixed;
      top: 59px;
      left: 0;
      right: 0;
      background: rgba(255, 255, 255, 0.98);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--border);
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.14);
      padding: 14px 16px 20px;
      z-index: 99;
      flex-direction: column;
      gap: 6px;
      max-height: calc(100dvh - 59px);
      overflow-y: auto;
    }}

    .mobile-drawer.open {{
      display: flex;
    }}

    .mobile-drawer a {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 11px 14px;
      border-radius: 10px;
      color: var(--text);
      text-decoration: none;
      font-size: 0.92rem;
      font-weight: 600;
      background: #faf7f2;
      border: 1px solid rgba(197, 160, 89, 0.18);
    }}

    .mobile-drawer a.active {{
      color: var(--primary);
      background: #fcf4f6;
      border-color: rgba(128, 20, 43, 0.25);
    }}

    .mobile-drawer-actions {{
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin-top: 8px;
      padding-top: 10px;
      border-top: 1px dashed var(--border);
    }}

    .sim-features-grid {{
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }}

    .sim-feature-chip {{
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      padding: 9px 10px;
      font-size: 0.78rem;
      color: #e6dfd6;
      display: flex;
      align-items: center;
      gap: 7px;
      line-height: 1.25;
    }}

    .sim-feature-chip svg {{
      color: var(--gold);
      flex-shrink: 0;
    }}

    .sim-sidebar-actions {{
      margin-top: auto;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }}

    .btn-sim-action-full {{
      background: var(--gold-gradient);
      color: #fff;
      border: none;
      padding: 12px 16px;
      border-radius: var(--radius-full);
      font-size: 0.88rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-align: center;
      text-decoration: none;
      box-shadow: 0 4px 14px rgba(197, 160, 89, 0.3);
      transition: transform 0.2s, opacity 0.2s;
    }}

    .btn-sim-action-full:hover {{
      transform: translateY(-1px);
      opacity: 0.95;
    }}

    .source-option-btn {{
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #eee;
      padding: 10px 14px;
      border-radius: var(--radius-sm);
      font-size: 0.84rem;
      font-weight: 600;
      text-align: center;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-decoration: none;
      transition: all 0.2s;
    }}

    .source-option-btn:hover {{
      background: rgba(255, 255, 255, 0.14);
    }}

    body.sim-open .clb-fab {{
      display: none !important;
    }}

    /* Toast Notification */
    .toast-box {{
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: #2a231f;
      color: #fff;
      padding: 12px 22px;
      border-radius: var(--radius-full);
      border: 1px solid var(--gold);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
      z-index: 10000;
      font-size: 0.88rem;
      display: none;
      align-items: center;
      gap: 10px;
    }}

    /* Responsive — Matched to CineLove Mobile & Desktop Parity */
    @media (max-width: 960px) {{
      .header-nav {{
        padding: 10px 16px;
        gap: 10px;
      }}
      .brand-symbol {{ width: 32px; height: 32px; font-size: 1.05rem; border-radius: 9px; }}
      .brand-title {{ font-size: 1.25rem; }}
      .brand-badge-vip {{ display: none; }}
      .header-menu {{ display: none; }}
      .header-actions .nav-link,
      .header-actions .btn-action-led {{ display: none; }}
      .header-actions .btn-action-nav {{ padding: 7px 12px; font-size: 0.78rem; }}
      .btn-mobile-menu {{ display: inline-flex; }}
      .header-stats {{ display: none; }}
    }}

    @media (max-width: 768px) {{
      .hero-banner {{ padding: 20px 16px 12px; }}
      .hero-pill {{ display: none; }}
      .hero-title {{ font-size: 1.65rem; margin-bottom: 6px; }}
      .hero-sub {{ font-size: 0.88rem; line-height: 1.45; }}

      .controls-container {{ margin-top: 8px; padding: 0 12px; }}
      .filter-card {{ padding: 12px; gap: 10px; border-radius: 16px; }}
      .filter-row-top {{ flex-direction: column; align-items: stretch; gap: 10px; }}
      .search-sort-group {{ order: -1; width: 100%; display: grid; grid-template-columns: 1fr auto; gap: 8px; }}
      .search-input-box {{ width: 100%; }}
      .search-input, .search-input:focus {{ width: 100%; font-size: 0.84rem; padding: 8px 12px 8px 36px; }}
      .sort-select {{ padding: 8px 12px; font-size: 0.8rem; max-width: 155px; }}
      .filter-pills {{
        flex-wrap: nowrap;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        padding-bottom: 2px;
        gap: 6px;
      }}
      .filter-pills::-webkit-scrollbar {{ display: none; }}
      .pill-btn {{ flex-shrink: 0; padding: 6px 12px; font-size: 0.8rem; }}
      .trend-tags-bar {{
        flex-wrap: nowrap;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        padding-top: 8px;
        gap: 6px;
      }}
      .trend-tags-bar::-webkit-scrollbar {{ display: none; }}
      .trend-label {{ display: none; }}
      .trend-tag {{ flex-shrink: 0; font-size: 0.76rem; padding: 4px 10px; }}

      .grid-container {{ margin: 16px auto 80px; padding: 0 12px; }}
      .grid-info-bar {{ font-size: 0.8rem; margin-bottom: 12px; }}
      .grid-hint-desktop {{ display: none; }}

      /* Full-screen Edge-to-Edge Mobile Simulator Modal (No Double Phone Bezel!) */
      .simulator-modal-backdrop {{ padding: 0; }}
      .simulator-modal-box {{ border-radius: 0; height: 100dvh; max-height: 100dvh; border: none; }}
      .sim-header {{ padding: 8px 12px; gap: 8px; height: 50px; flex-wrap: nowrap; }}
      .sim-header-left {{ flex: 1; min-width: 0; gap: 8px; }}
      .sim-code-pill {{ flex-shrink: 0; font-size: 0.72rem; padding: 2px 8px; }}
      .sim-title {{ font-size: 0.96rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }}
      .sim-device-pills {{ display: none; }}
      .btn-sim-close {{ width: 32px; height: 32px; font-size: 1rem; flex-shrink: 0; }}
      .sim-body {{ flex-direction: column; }}
      .sim-stage {{ padding: 0; flex: 1; min-height: 0; overflow: hidden; }}
      .phone-mockup-frame {{
        width: 100% !important;
        height: 100% !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
      }}
      .phone-dynamic-island {{ display: none !important; }}
      .sim-sidebar {{
        width: 100%;
        height: auto;
        max-height: none;
        padding: 10px 12px;
        border-left: none;
        border-top: 1px solid rgba(255, 255, 255, 0.12);
        background: #1b1613;
        flex-direction: row;
        align-items: center;
        gap: 8px;
      }}
      .sim-features-wrap {{ display: none; }}
      .sim-sidebar-actions {{
        flex-direction: row;
        width: 100%;
        margin-top: 0;
        gap: 8px;
      }}
      .sim-sidebar-actions .btn-sim-action-full {{
        flex: 1;
        padding: 10px 12px;
        font-size: 0.82rem;
      }}
      .sim-sidebar-actions .btn-sim-open-tab {{ display: none; }}
      .sim-sidebar-actions .source-option-btn {{
        padding: 10px 12px;
        flex-shrink: 0;
      }}
      .sim-sidebar-actions .source-option-btn .btn-label-desktop {{ display: none; }}
    }}

    @media (max-width: 640px) {{
      .templates-grid {{
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }}
      .template-card {{ border-radius: 14px; }}
      .card-thumb-wrap {{ height: auto; aspect-ratio: 3 / 4.2; }}
      .card-hover-overlay {{ display: none; }}
      .badge-code {{ top: 8px; left: 8px; padding: 2px 7px; font-size: 0.68rem; }}
      .badge-vip, .badge-free {{ top: 8px; right: 8px; padding: 3px 8px; font-size: 0.68rem; }}
      .card-body {{ padding: 10px; }}
      .card-meta-stats, .card-desc {{ display: none; }}
      .card-title {{ font-size: 0.92rem; line-height: 1.3; margin-bottom: 8px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 2.4em; }}
      .card-footer {{ padding-top: 8px; }}
      .btn-fav svg {{ width: 16px; height: 16px; }}
      .btn-card-text-preview {{ font-size: 0.78rem; gap: 4px; }}
    }}
  </style>
</head>
<body>

  <!-- 1. Header Navigation Bar -->
  <header class="header-nav">
    <a href="index.html" class="brand-wrap">
      <div class="brand-symbol">C</div>
      <div class="brand-text">
        <span class="brand-title">CineLove</span>
        <span class="brand-badge-vip">Nền Tảng Thiệp Cưới &amp; Sân Khấu Số</span>
      </div>
    </a>

    <nav class="header-menu">
      <a href="index.html" class="nav-link active"><span>Mẫu thiệp</span></a>
      <a href="man-hinh-led-dam-cuoi.html" class="nav-link"><span>Màn hình LED</span></a>
      <a href="video-dam-ngo.html" class="nav-link"><span>Video dạm ngõ</span></a>
      <a href="tools-nen-anh.html" class="nav-link"><span>Nén ảnh</span></a>
      <a href="thiep-cuoi-khach-hang.html" class="nav-link"><span>Khách hàng</span></a>
      <a href="pricing-plans.html" class="nav-link"><span>Bảng giá</span></a>
      <a href="contact.html" class="nav-link"><span>Liên hệ</span></a>
    </nav>

    <div class="header-actions">
      <a href="wedding_app/dashboard.html" class="nav-link"><span>RSVP</span></a>
      <a href="wedding_app/led.html" class="btn-action-led"><span>Trình chiếu LED</span></a>
      <a href="wedding_app/editor.html" class="btn-action-nav">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
        <span>Studio Thiệp</span>
      </a>
      <button type="button" class="btn-mobile-menu" id="mobileMenuBtn" onclick="toggleMobileNav()" aria-label="Mở menu">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
      </button>
    </div>
  </header>

  <div class="mobile-drawer" id="mobileNavDrawer">
    <a href="index.html" class="active"><span>Kho 109 Mẫu Thiệp</span></a>
    <a href="man-hinh-led-dam-cuoi.html"><span>Màn Hình LED Tiệc Cưới</span></a>
    <a href="video-dam-ngo.html"><span>Video &amp; Phông TV Dạm Ngõ</span></a>
    <a href="tools-nen-anh.html"><span>Công Cụ Nén Ảnh Cưới</span></a>
    <a href="thiep-cuoi-khach-hang.html"><span>Kho Thiệp Khách Hàng</span></a>
    <a href="pricing-plans.html"><span>Bảng Giá Dịch Vụ</span></a>
    <a href="contact.html"><span>Liên Hệ Hỗ Trợ</span></a>
    <div class="mobile-drawer-actions">
      <a href="wedding_app/dashboard.html"><span>Quản Trị RSVP</span></a>
      <a href="wedding_app/led.html"><span>Sân Khấu LED 4K</span></a>
    </div>
  </div>

  <!-- 2. Hero Introduction -->
  <section class="hero-banner">
    <div class="hero-pill">
      <span>NỀN TẢNG THIỆP CƯỚI SỐ TỰ CHỦ · KHÔNG WATERMARK</span>
    </div>
    <h1 class="hero-title">Kho 109 Mẫu Thiệp Cưới Online</h1>
    <p class="hero-sub">
      Tự do xem trước 109 mẫu thiết kế, tùy chỉnh thông tin cặp đôi và gửi thiệp mời trực tuyến tức thì.
    </p>
  </section>

  <!-- 3. Filter & Controls Bar -->
  <section class="controls-container">
    <div class="filter-card">
      <div class="filter-row-top">
        <div class="filter-pills" id="filterPillsGroup">
          <button class="pill-btn active" data-filter="all">
            <span>Tất cả</span>
            <span class="pill-count" id="countAll">109</span>
          </button>
          <button class="pill-btn" data-filter="vip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>
            <span>Gói VIP</span>
            <span class="pill-count" id="countVip">49</span>
          </button>
          <button class="pill-btn" data-filter="free">
            <span>Miễn phí</span>
            <span class="pill-count" id="countFree">60</span>
          </button>
          <button class="pill-btn" data-filter="trending">
            <span>Xu hướng</span>
            <span class="pill-count" id="countTrending">24</span>
          </button>
          <button class="pill-btn" data-filter="favs">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>
            <span>Đã thích</span>
            <span class="pill-count" id="countFavs">0</span>
          </button>
        </div>

        <div class="search-sort-group">
          <div class="search-input-box">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" id="searchInput" class="search-input" placeholder="Tìm theo tên hoặc mã C61, C39...">
          </div>

          <select id="sortSelect" class="sort-select">
            <option value="usage_desc">Đề xuất / Dùng nhiều</option>
            <option value="views_desc">Xem nhiều nhất</option>
            <option value="favs_desc">Yêu thích nhất</option>
            <option value="newest">Mới cập nhật</option>
            <option value="code_asc">Mã thiệp (C1 - C109)</option>
          </select>
        </div>
      </div>

      <div class="trend-tags-bar">
        <span class="trend-label">Phong cách nổi bật:</span>
        <button class="trend-tag" onclick="filterByKeyword('hoa hồng')">Hoa hồng đỏ (C39)</button>
        <button class="trend-tag" onclick="filterByKeyword('tạp chí')">Tạp chí thời thượng (C61)</button>
        <button class="trend-tag" onclick="filterByKeyword('xe hoa')">Minh họa xe hoa (C47)</button>
        <button class="trend-tag" onclick="filterByKeyword('phong bì')">Phong bì hoa cúc (C44)</button>
        <button class="trend-tag" onclick="filterByKeyword('khung vòm')">Khung vòm sang trọng (C36)</button>
        <button class="trend-tag" onclick="filterByKeyword('biển')">Biển xanh dải phim (C1)</button>
      </div>
    </div>
  </section>

  <!-- 4. Template Grid Section -->
  <main class="grid-container">
    <div class="grid-info-bar">
      <div>Đang hiển thị <strong id="visibleCount" style="color: var(--primary);">109</strong> mẫu thiệp</div>
      <div class="grid-hint-desktop">Chọn mẫu bất kỳ để xem trước tương tác</div>
    </div>

    <div class="templates-grid" id="templatesGrid">
      <!-- Injected by JavaScript -->
    </div>
  </main>

  <!-- ========================================================================
       5. INTERACTIVE PHONE SIMULATOR MODAL
       ======================================================================== -->
  <div class="simulator-modal-backdrop" id="simModal">
    <div class="simulator-modal-box">
      
      <!-- Sim Top Bar -->
      <div class="sim-header">
        <div class="sim-header-left">
          <span class="sim-code-pill" id="simCodeBadge">C61</span>
          <h2 class="sim-title" id="simTitle">Thiệp cưới tạp chí Our Love Begins</h2>
        </div>

        <div class="sim-header-controls">
          <div class="sim-device-pills">
            <button class="device-btn active" onclick="setSimDevice('iphone')">iPhone</button>
            <button class="device-btn" onclick="setSimDevice('samsung')">Samsung</button>
            <button class="device-btn" onclick="setSimDevice('tablet')">Tablet</button>
          </div>
          <button class="btn-sim-close" onclick="closeSimModal()" title="Đóng modal (Esc)">✕</button>
        </div>
      </div>

      <!-- Sim Main Workspace -->
      <div class="sim-body">
        
        <!-- Stage Frame (Center) -->
        <div class="sim-stage">
          <div class="phone-mockup-frame" id="phoneMockupFrame">
            <!-- Dynamic Island Bezel -->
            <div class="phone-dynamic-island" id="phoneIsland">
              <div class="phone-notch-pill">
                <div class="island-camera"></div>
              </div>
            </div>

            <!-- Live Iframe Renderer -->
            <iframe id="simIframe" class="sim-iframe" src="" allow="autoplay"></iframe>
          </div>
        </div>

        <!-- Sidebar Info & Actions -->
        <aside class="sim-sidebar">
          <div class="sim-features-wrap">
            <div class="sim-section-title">Có trong mẫu này</div>
            <div class="sim-features-grid">
              <div class="sim-feature-chip"><span>Xác nhận tham dự (RSVP)</span></div>
              <div class="sim-feature-chip"><span>Hộp lời chúc &amp; Quà cưới</span></div>
              <div class="sim-feature-chip"><span>Bản đồ Google Maps</span></div>
              <div class="sim-feature-chip"><span>Đếm ngược ngày cưới</span></div>
              <div class="sim-feature-chip"><span>Nhạc nền tự động</span></div>
              <div class="sim-feature-chip"><span>Hiệu ứng mở phong bì</span></div>
            </div>
          </div>

          <div class="sim-sidebar-actions">
            <a id="btnSimEditStudio" href="wedding_app/editor.html" class="btn-sim-action-full">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
              <span>Tùy Chỉnh Mẫu Này</span>
            </a>
            <a id="btnSimOpenFull" href="#" target="_blank" class="source-option-btn btn-sim-open-tab">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
              <span>Mở Toàn Màn Hình</span>
            </a>
            <button type="button" onclick="if(window.openClientFeedbackModal && activeTemplate) openClientFeedbackModal('Mẫu ' + activeTemplate.code + ' - ' + activeTemplate.name)" class="source-option-btn" title="Gửi góp ý">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span class="btn-label-desktop">Gửi Góp Ý Mẫu Này</span>
            </button>
            <button type="button" onclick="copyShareLink()" class="source-option-btn" title="Sao chép link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              <span class="btn-label-desktop">Sao chép liên kết</span>
            </button>
          </div>
        </aside>
      </div>

    </div>
  </div>

  <!-- Toast Notification -->
  <div class="toast-box" id="toastBox">
    <span>Đã sao chép liên kết vào bộ nhớ tạm!</span>
  </div>

  <!-- ========================================================================
       DATA & CONTROLLER LOGIC
       ======================================================================== -->
  <script>
    // Embedded 109 Verified CineLove Templates
    const ALL_TEMPLATES = {templates_json_str};

    // State
    let currentFilter = "all";
    let searchQuery = "";
    let currentSort = "usage_desc";
    let activeTemplate = ALL_TEMPLATES[0] || null;
    let simMode = "cinelove"; // Default preview uses original template source

    // LocalStorage Favorites
    function getFavs() {{
      try {{
        return JSON.parse(localStorage.getItem("cinelove_favs_v2") || "{{}}");
      }} catch (_) {{
        return {{}};
      }}
    }}

    function toggleFav(code, e) {{
      if (e) e.stopPropagation();
      const favs = getFavs();
      favs[code] = !favs[code];
      localStorage.setItem("cinelove_favs_v2", JSON.stringify(favs));
      renderGrid();
    }}

    // Filter by Trending Tag
    function filterByKeyword(kw) {{
      document.getElementById("searchInput").value = kw;
      searchQuery = kw.toLowerCase().trim();

      // Auto switch to "all" if current filter category has 0 matches
      const matchesInCurrent = ALL_TEMPLATES.filter(t => {{
        if (currentFilter === "vip" && !t.isVip) return false;
        if (currentFilter === "free" && t.isVip) return false;
        if (currentFilter === "trending" && t.usage < 15000) return false;
        return t.code.toLowerCase().includes(searchQuery) || t.name.toLowerCase().includes(searchQuery) || t.desc.toLowerCase().includes(searchQuery);
      }});

      if (matchesInCurrent.length === 0) {{
        currentFilter = "all";
        document.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
        const btnAll = document.querySelector('.pill-btn[data-filter="all"]');
        if (btnAll) btnAll.classList.add("active");
      }}
      renderGrid();
    }}

    function resetSearchAndFilters() {{
      document.getElementById("searchInput").value = "";
      searchQuery = "";
      currentFilter = "all";
      document.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
      const btnAll = document.querySelector('.pill-btn[data-filter="all"]');
      if (btnAll) btnAll.classList.add("active");
      renderGrid();
    }}

    // Format number helper
    function fmtNum(n) {{
      if (n >= 1000) return (n / 1000).toFixed(1) + "k";
      return n.toString();
    }}

    // Render Grid
    function renderGrid() {{
      const grid = document.getElementById("templatesGrid");
      const favs = getFavs();

      // 1. Filter
      let list = ALL_TEMPLATES.filter(t => {{
        // Category / Tier filter
        if (currentFilter === "vip" && !t.isVip) return false;
        if (currentFilter === "free" && t.isVip) return false;
        if (currentFilter === "trending" && t.usage < 15000) return false;
        if (currentFilter === "favs" && !favs[t.code]) return false;

        // Search Query
        if (searchQuery) {{
          const matchCode = t.code.toLowerCase().includes(searchQuery);
          const matchName = t.name.toLowerCase().includes(searchQuery);
          const matchDesc = t.desc.toLowerCase().includes(searchQuery);
          if (!matchCode && !matchName && !matchDesc) return false;
        }}
        return true;
      }});

      // 2. Sort
      list.sort((a, b) => {{
        if (currentSort === "usage_desc") return b.usage - a.usage;
        if (currentSort === "views_desc") return b.views - a.views;
        if (currentSort === "favs_desc") return b.favs - a.favs;
        if (currentSort === "newest") return new Date(b.date) - new Date(a.date);
        if (currentSort === "code_asc") {{
          const numA = parseInt(a.code.replace(/[^0-9]/g, '')) || 0;
          const numB = parseInt(b.code.replace(/[^0-9]/g, '')) || 0;
          return numA - numB;
        }}
        return 0;
      }});

      document.getElementById("visibleCount").innerText = list.length;
      const favsCount = Object.keys(favs).filter(k => favs[k]).length;
      const countFavsEl = document.getElementById("countFavs");
      if (countFavsEl) countFavsEl.innerText = favsCount;

      // 3. Render HTML Cards
      if (list.length === 0) {{
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: var(--muted);">
            <p style="font-size: 1.2rem; margin-bottom: 8px;">Không tìm thấy mẫu thiệp nào phù hợp trong bộ lọc này.</p>
            <p style="font-size: 0.9rem; margin-bottom: 16px;">Hãy thử xóa từ khóa tìm kiếm hoặc bấm nút bên dưới để mở toàn bộ 109 mẫu.</p>
            <button type="button" onclick="resetSearchAndFilters()" class="btn-action-nav" style="cursor: pointer; border: none; margin: 0 auto;">
              <span>Xem Lại Toàn Bộ 109 Mẫu</span>
            </button>
          </div>
        `;
        return;
      }}

      const svgCrown = '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>';
      const svgHeartOn = '<svg width="18" height="18" viewBox="0 0 24 24" fill="#d6336c" stroke="#d6336c" stroke-width="2"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>';
      const svgHeartOff = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>';
      const svgEye = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
      const svgHeartStat = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>';

      grid.innerHTML = list.map(t => {{
        const isFaved = !!favs[t.code];
        const localThumb = "temp/" + t.thumb;
        const cdnThumb = "https://assets.cinelove.me/" + t.thumb;

        return `
          <div class="template-card" onclick="openSimModal('${{t.code}}')">
            
            <div class="card-thumb-wrap">
              <span class="badge-code">${{t.code}}</span>
              ${{t.isVip ? `<span class="badge-vip">${{svgCrown}}<span>VIP</span></span>` : '<span class="badge-free">Basic</span>'}}
              
              <img 
                src="${{localThumb}}" 
                alt="${{t.name}}" 
                class="card-thumb-img" 
                loading="lazy" 
                onerror="this.onerror=null; this.src='${{cdnThumb}}';"
              >

              <div class="card-hover-overlay">
                <button class="btn-preview-card" onclick="openSimModal('${{t.code}}'); event.stopPropagation();">
                  <span>Xem trước tương tác</span>
                </button>
                <a href="preview.html?slug=${{encodeURIComponent(t.slug)}}&code=${{encodeURIComponent(t.code)}}&name=${{encodeURIComponent(t.name)}}" target="_blank" class="btn-open-full-card" onclick="event.stopPropagation();">
                  <span>Mở toàn màn hình</span>
                </a>
              </div>
            </div>

            <div class="card-body">
              <div class="card-meta-stats">
                <span class="stat-badge hot">${{fmtNum(t.usage)}} dùng</span>
                <span class="stat-badge">${{svgEye}} ${{fmtNum(t.views)}}</span>
                <span class="stat-badge">${{svgHeartStat}} ${{fmtNum(t.favs)}}</span>
              </div>

              <h3 class="card-title">${{t.name}}</h3>
              <p class="card-desc">${{t.desc}}</p>

              <div class="card-footer">
                <button class="btn-fav ${{isFaved ? 'active' : ''}}" onclick="toggleFav('${{t.code}}', event)" title="Yêu thích">
                  ${{isFaved ? svgHeartOn : svgHeartOff}}
                </button>

                <button class="btn-card-text-preview" onclick="openSimModal('${{t.code}}'); event.stopPropagation();">
                  <span>Xem thử</span> →
                </button>
              </div>
            </div>

          </div>
        `;
      }}).join("");
    }}

    function toggleMobileNav() {{
      const drawer = document.getElementById("mobileNavDrawer");
      if (drawer) drawer.classList.toggle("open");
    }}

    // ==========================================================================
    // SIMULATOR MODAL LOGIC
    // ==========================================================================
    function openSimModal(code) {{
      const drawer = document.getElementById("mobileNavDrawer");
      if (drawer) drawer.classList.remove("open");

      const found = ALL_TEMPLATES.find(x => x.code === code) || ALL_TEMPLATES[0];
      activeTemplate = found;

      document.getElementById("simCodeBadge").innerText = found.code;
      document.getElementById("simTitle").innerText = found.name;
      document.getElementById("btnSimOpenFull").href = `preview.html?slug=${{encodeURIComponent(found.slug)}}&code=${{encodeURIComponent(found.code)}}&name=${{encodeURIComponent(found.name)}}`;
      const editBtn = document.getElementById("btnSimEditStudio");
      if (editBtn) editBtn.href = `wedding_app/editor.html?template=${{encodeURIComponent(found.code)}}&slug=${{encodeURIComponent(found.slug)}}`;

      updateSimIframe();

      const modal = document.getElementById("simModal");
      modal.classList.add("active");
      document.body.classList.add("sim-open");
      document.body.style.overflow = "hidden";
    }}

    function closeSimModal() {{
      const modal = document.getElementById("simModal");
      modal.classList.remove("active");
      document.body.classList.remove("sim-open");
      document.getElementById("simIframe").src = "";
      document.body.style.overflow = "auto";
    }}

    function updateSimIframe() {{
      if (!activeTemplate) return;
      const iframe = document.getElementById("simIframe");
      iframe.removeAttribute("srcdoc");
      iframe.src = `https://cinelove.me/template/iframe/${{activeTemplate.slug}}`;
    }}

    function setSimDevice(device, btn) {{
      const frame = document.getElementById("phoneMockupFrame");
      const island = document.getElementById("phoneIsland");
      document.querySelectorAll(".device-btn").forEach(b => b.classList.remove("active"));
      if (btn) {{
        btn.classList.add("active");
      }} else {{
        const matched = document.querySelector(`.device-btn[onclick*="${{device}}"]`);
        if (matched) matched.classList.add("active");
      }}

      if (device === "iphone") {{
        frame.style.width = "390px";
        frame.style.height = "740px";
        frame.style.borderRadius = "46px";
        island.style.display = "flex";
      }} else if (device === "samsung") {{
        frame.style.width = "360px";
        frame.style.height = "760px";
        frame.style.borderRadius = "36px";
        island.style.display = "none";
      }} else if (device === "tablet") {{
        frame.style.width = "520px";
        frame.style.height = "760px";
        frame.style.borderRadius = "26px";
        island.style.display = "none";
      }}
    }}

    function copyShareLink() {{
      if (!activeTemplate) return;
      const fullUrl = new URL(`preview.html?slug=${{encodeURIComponent(activeTemplate.slug)}}&code=${{encodeURIComponent(activeTemplate.code)}}&name=${{encodeURIComponent(activeTemplate.name)}}`, window.location.href).href;
      
      navigator.clipboard.writeText(fullUrl).then(() => {{
        const toast = document.getElementById("toastBox");
        if (toast) {{
          toast.style.display = "flex";
          setTimeout(() => {{ toast.style.display = "none"; }}, 2500);
        }} else {{
          alert("🎉 Đã sao chép link thiệp thành công!\\n" + fullUrl);
        }}
      }}).catch(() => {{
        prompt("Sao chép link thiệp bên dưới:", fullUrl);
      }});
    }}

    // Keydown listener (Escape to close)
    document.addEventListener("keydown", (e) => {{
      if (e.key === "Escape") closeSimModal();
    }});

    // Initialize & Bind Event Listeners
    document.addEventListener("DOMContentLoaded", () => {{
      // Filter Pills
      document.querySelectorAll(".pill-btn").forEach(btn => {{
        btn.addEventListener("click", () => {{
          document.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          currentFilter = btn.dataset.filter;
          renderGrid();
        }});
      }});

      // Search Input
      document.getElementById("searchInput").addEventListener("input", (e) => {{
        searchQuery = e.target.value.toLowerCase().trim();
        renderGrid();
      }});

      // Sort Select
      document.getElementById("sortSelect").addEventListener("change", (e) => {{
        currentSort = e.target.value;
        renderGrid();
      }});

      // Calculate Header & Pill Stats safely
      const total = ALL_TEMPLATES.length;
      const vipCount = ALL_TEMPLATES.filter(t => t.isVip).length;
      const freeCount = total - vipCount;
      const trendingCount = ALL_TEMPLATES.filter(t => t.usage >= 15000).length;

      const setStatText = (id, val) => {{
        const el = document.getElementById(id);
        if (el) el.innerText = val;
      }};
      setStatText("statTotalCount", total);
      setStatText("statVipCount", vipCount);
      setStatText("statFreeCount", freeCount);
      setStatText("countAll", total);
      setStatText("countVip", vipCount);
      setStatText("countFree", freeCount);
      setStatText("countTrending", trendingCount);

      // Initial Render
      renderGrid();
    }});
  </script>
  <script src="wedding_app/js/client_demo_bridge.js"></script>
</body>
</html>
'''

with open(OUTPUT_HTML_PATH, "w", encoding="utf-8") as f:
    f.write(html_template)

# Also emit synced wedding_app/templates.html with adjusted relative paths
templates_sub_html = (
    html_template
    .replace('href="temp/', 'href="../temp/')
    .replace('"temp/', '"../temp/')
    .replace('`temp/', '`../temp/')
    .replace('href="index.html"', 'href="../index.html"')
    .replace('href="man-hinh-led-dam-cuoi.html"', 'href="../man-hinh-led-dam-cuoi.html"')
    .replace('href="video-dam-ngo.html"', 'href="../video-dam-ngo.html"')
    .replace('href="tools-nen-anh.html"', 'href="../tools-nen-anh.html"')
    .replace('href="thiep-cuoi-khach-hang.html"', 'href="../thiep-cuoi-khach-hang.html"')
    .replace('href="pricing-plans.html"', 'href="../pricing-plans.html"')
    .replace('href="contact.html"', 'href="../contact.html"')
    .replace('href="preview.html?', 'href="../preview.html?')
    .replace('`preview.html?', '`../preview.html?')
    .replace('wedding_app/', '')
    .replace('.replace("index.html", "")', '.replace("templates.html", "")')
)
SUB_OUTPUT_PATH = r"F:\web_tinhyeu\wedding_app\templates.html"
with open(SUB_OUTPUT_PATH, "w", encoding="utf-8") as f:
    f.write(templates_sub_html)

print(f"Successfully generated {OUTPUT_HTML_PATH} ({len(html_template)} bytes) and {SUB_OUTPUT_PATH} ({len(templates_sub_html)} bytes)")
