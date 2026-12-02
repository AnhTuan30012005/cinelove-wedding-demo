/**
 * CLIENT_DEMO_BRIDGE.JS
 * Bộ cầu nối trải nghiệm khách hàng duyệt web (Zero-Auth, Zero-Dead-Links, Live Feedback & Interactive Marketing Pages)
 */
(function () {
  if (window.__CINELOVE_DEMO_BRIDGE__) return;
  window.__CINELOVE_DEMO_BRIDGE__ = true;

  const isInsideWeddingApp = window.location.pathname.replace(/\\/g, "/").includes("/wedding_app/");
  const ROOT_PREFIX = isInsideWeddingApp ? "../" : "";
  const APP_PREFIX = isInsideWeddingApp ? "" : "wedding_app/";
  const FEEDBACK_KEY = "cinelove_client_feedback";

  function escapeHtml(str) {
    if (!str) return "";
    return String(str).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  function showBridgeToast(msg) {
    let el = document.getElementById("clBridgeToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "clBridgeToast";
      el.className = "clb-toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__clbToastTimer);
    window.__clbToastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 3000);
  }
  window.showBridgeToast = showBridgeToast;

  function getFeedbackList() {
    try {
      return JSON.parse(localStorage.getItem(FEEDBACK_KEY) || "[]");
    } catch (_) {
      return [];
    }
  }

  function saveFeedbackList(list) {
    try {
      localStorage.setItem(FEEDBACK_KEY, JSON.stringify(list));
      window.dispatchEvent(new CustomEvent("cinelove:feedback-updated", { detail: list }));
    } catch (_) {}
  }

  function injectStyles() {
    if (document.getElementById("clBridgeStyles")) return;
    const st = document.createElement("style");
    st.id = "clBridgeStyles";
    st.textContent = `
      .clb-fab {
        position: fixed;
        left: 20px;
        bottom: 22px;
        z-index: 9994;
        background: linear-gradient(135deg, #80142b 0%, #a81c3a 100%);
        color: #fff;
        border: 1px solid rgba(223, 186, 115, 0.65);
        border-radius: 999px;
        padding: 10px 18px;
        font-family: "CineLove SN Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 13.5px;
        font-weight: 700;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        box-shadow: 0 10px 28px rgba(128, 20, 43, 0.35);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }
      .clb-fab:hover {
        transform: translateY(-2px);
        box-shadow: 0 14px 32px rgba(128, 20, 43, 0.48);
      }
      .clb-fab-badge {
        background: #dfba73;
        color: #2b1808;
        font-size: 11px;
        font-weight: 800;
        padding: 1px 7px;
        border-radius: 999px;
      }
      .clb-backdrop {
        position: fixed;
        inset: 0;
        z-index: 10020;
        background: rgba(18, 15, 18, 0.68);
        backdrop-filter: blur(8px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 16px;
        font-family: "CineLove SN Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      .clb-backdrop.active {
        display: flex;
      }
      .clb-modal {
        background: #ffffff;
        color: #262220;
        width: 100%;
        max-width: 520px;
        max-height: 90vh;
        border-radius: 22px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4);
        border: 1px solid #ede4d8;
      }
      .clb-head {
        background: linear-gradient(135deg, #2a181d, #80142b);
        color: #fff;
        padding: 18px 22px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .clb-head h3 {
        margin: 0;
        font-size: 17px;
        font-weight: 700;
        color: #fff;
      }
      .clb-head p {
        margin: 3px 0 0;
        font-size: 12px;
        color: rgba(255, 255, 255, 0.82);
      }
      .clb-close {
        background: rgba(255, 255, 255, 0.16);
        border: none;
        color: #fff;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        font-size: 18px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .clb-body {
        padding: 20px 22px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .clb-stars {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .clb-star-btn {
        background: #faf6f0;
        border: 1px solid #e6dccf;
        border-radius: 10px;
        padding: 6px 12px;
        font-size: 15px;
        cursor: pointer;
        transition: all 0.15s;
      }
      .clb-star-btn.active {
        background: #fff4da;
        border-color: #c5a059;
        transform: scale(1.05);
        font-weight: 700;
      }
      .clb-input, .clb-textarea {
        width: 100%;
        padding: 10px 12px;
        border-radius: 10px;
        border: 1px solid #ddd4c8;
        font-size: 13.5px;
        font-family: inherit;
        color: #262220;
        background: #fcfbf9;
      }
      .clb-input:focus, .clb-textarea:focus {
        outline: none;
        border-color: #80142b;
        background: #fff;
      }
      .clb-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .clb-chip {
        background: #f6efe6;
        border: 1px solid #e4d6c3;
        color: #5c4528;
        font-size: 12px;
        font-weight: 600;
        padding: 5px 10px;
        border-radius: 999px;
        cursor: pointer;
      }
      .clb-chip:hover {
        background: #eadbc6;
      }
      .clb-btn-primary {
        background: linear-gradient(135deg, #80142b, #a61c39);
        color: #fff;
        border: none;
        padding: 11px 18px;
        border-radius: 999px;
        font-size: 14px;
        font-weight: 700;
        cursor: pointer;
      }
      .clb-btn-secondary {
        background: #f5efe7;
        color: #523d24;
        border: 1px solid #dfd2c0;
        padding: 9px 14px;
        border-radius: 999px;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .clb-fb-list {
        max-height: 180px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 8px;
        border-top: 1px dashed #e5dcd0;
        padding-top: 12px;
      }
      .clb-fb-item {
        background: #faf7f2;
        border: 1px solid #ece3d6;
        border-radius: 10px;
        padding: 10px 12px;
        font-size: 12.5px;
      }
      .clb-quick-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }
      .clb-quick-card {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 12px 14px;
        border-radius: 12px;
        border: 1px solid #eae0d3;
        background: #fbf9f6;
        text-decoration: none;
        color: #262220;
        transition: all 0.18s;
      }
      .clb-quick-card:hover {
        border-color: #c5a059;
        background: #fff9ee;
        transform: translateY(-1px);
      }
      .clb-quick-card strong {
        font-size: 13.5px;
        color: #80142b;
      }
      .clb-quick-card span {
        font-size: 11.5px;
        color: #6f675f;
      }
      .clb-toast {
        position: fixed;
        bottom: 26px;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        z-index: 10050;
        background: #221c1a;
        color: #fff;
        border: 1px solid #c5a059;
        padding: 10px 20px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 600;
        box-shadow: 0 10px 28px rgba(0,0,0,0.35);
        opacity: 0;
        pointer-events: none;
        transition: all 0.25s ease;
      }
      .clb-toast.show {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
      /* Live LED Preview Stage inside man-hinh-led-dam-cuoi.html */
      .clb-led-screen-fill {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 12px;
        color: #fff;
        position: relative;
        overflow: hidden;
        background: radial-gradient(circle at 50% 25%, #3b1c4a 0%, #140b29 58%, #070410 100%);
      }
      .clb-led-screen-fill::before {
        content: "✦  ✧  ✦  ✧  ✦";
        position: absolute;
        top: 10px;
        font-size: 10px;
        letter-spacing: 6px;
        color: rgba(255, 224, 150, 0.65);
      }
      @media (max-width: 1023px) {
        body.clb-has-bottom-dock .clb-fab {
          top: 12px;
          left: 12px;
          bottom: auto;
          padding: 7px 13px;
          font-size: 12px;
        }
      }
      @media (max-width: 640px) {
        .clb-fab {
          left: 12px;
          bottom: 14px;
          padding: 8px 14px;
          font-size: 12px;
        }
        .clb-quick-grid {
          grid-template-columns: 1fr;
        }
      }
    `;
    document.head.appendChild(st);
  }

  function buildModals() {
    if (document.getElementById("clbFeedbackBackdrop")) return;

    // 1. Floating Feedback Pill (skip inside phone iframes)
    if (window.self === window.top) {
      const fab = document.createElement("button");
      fab.type = "button";
      fab.id = "clbFeedbackFab";
      fab.className = "clb-fab";
      const count = getFeedbackList().length;
      fab.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>Góp Ý Demo</span><span class="clb-fab-badge" id="clbFabCount">${count}</span>`;
      fab.addEventListener("click", openClientFeedbackModal);
      document.body.appendChild(fab);
    }

    // 2. Client Feedback Modal
    const fbWrap = document.createElement("div");
    fbWrap.id = "clbFeedbackBackdrop";
    fbWrap.className = "clb-backdrop";
    fbWrap.innerHTML = `
      <div class="clb-modal" role="dialog" aria-modal="true" aria-labelledby="clbFbTitle" onclick="event.stopPropagation()">
        <div class="clb-head">
          <div>
            <h3 id="clbFbTitle">Góp Ý &amp; Phản Hồi Bản Demo</h3>
            <p>Ghi chú chỉnh sửa mẫu thiệp, màu sắc, nhạc nền hoặc duyệt bản giao diện</p>
          </div>
          <button type="button" class="clb-close" id="clbCloseFb" aria-label="Đóng">✕</button>
        </div>
        <div class="clb-body">
          <div>
            <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px;color:#554c44;">Mức độ hài lòng bản xem trước:</label>
            <div class="clb-stars" id="clbStarsRow">
              <button type="button" class="clb-star-btn" data-rating="3">⭐⭐⭐ Ổn</button>
              <button type="button" class="clb-star-btn" data-rating="4">⭐⭐⭐⭐ Đẹp</button>
              <button type="button" class="clb-star-btn active" data-rating="5">⭐⭐⭐⭐⭐ Rất ưng ý</button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;color:#554c44;">Tên người góp ý</label>
              <input type="text" id="clbReviewerName" class="clb-input" placeholder="VD: Anh Minh / Chị Lan" value="Khách hàng duyệt web">
            </div>
            <div>
              <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;color:#554c44;">Mẫu / Trang đang xem</label>
              <input type="text" id="clbTargetRef" class="clb-input" placeholder="VD: Mẫu C44, C61...">
            </div>
          </div>

          <div>
            <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px;color:#554c44;">Chọn nhanh ý kiến hoặc nhập chi tiết:</label>
            <div class="clb-chips">
              <button type="button" class="clb-chip" data-note="Chốt duyệt mẫu giao diện này, lên nội dung thật giúp mình nhé! ">✅ Duyệt mẫu này</button>
              <button type="button" class="clb-chip" data-note="Muốn đổi tông màu sang đỏ rượu / vàng kem ấm hơn. ">🎨 Đổi tông màu</button>
              <button type="button" class="clb-chip" data-note="Cần thay bộ ảnh cưới và cập nhật lại lịch trình 2 họ. ">📸 Thay bộ ảnh & lịch</button>
              <button type="button" class="clb-chip" data-note="Nhạc nền và hiệu ứng mở phong bì rất mượt! ">🎵 Nhạc & phong bì đẹp</button>
            </div>
          </div>

          <textarea id="clbNoteInput" class="clb-textarea" rows="3" placeholder="Nhập yêu cầu chỉnh sửa hoặc nhận xét của bạn tại đây..."></textarea>

          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="clb-btn-primary" id="clbSubmitFbBtn" style="flex:1;">Lưu Góp Ý Ngay</button>
            <button type="button" class="clb-btn-secondary" id="clbCopyFbBtn">Copy Gửi Zalo</button>
            <a href="${APP_PREFIX}dashboard.html#clientFeedbackSection" class="clb-btn-secondary" style="text-decoration:none;display:inline-flex;align-items:center;">Xem Bảng Tổng Hợp</a>
          </div>

          <div class="clb-fb-list" id="clbFbHistory"></div>
        </div>
      </div>
    `;
    fbWrap.addEventListener("click", closeClientFeedbackModal);
    document.body.appendChild(fbWrap);

    // 3. VIP Quick-Access Hub Modal (replaces Login / Account requirement)
    const hubWrap = document.createElement("div");
    hubWrap.id = "clbVipHubBackdrop";
    hubWrap.className = "clb-backdrop";
    hubWrap.innerHTML = `
      <div class="clb-modal" role="dialog" aria-modal="true" onclick="event.stopPropagation()">
        <div class="clb-head">
          <div>
            <h3>✨ Cổng Trải Nghiệm Khách Hàng VIP</h3>
            <p>Bản bàn giao xem trước đã mở khóa 100% tính năng — Không cần đăng nhập hay thanh toán</p>
          </div>
          <button type="button" class="clb-close" id="clbCloseHub" aria-label="Đóng">✕</button>
        </div>
        <div class="clb-body">
          <div class="clb-quick-grid">
            <a href="${ROOT_PREFIX}index.html" class="clb-quick-card">
              <strong>💌 Kho 109 Mẫu Thiệp</strong>
              <span>Xem thử tương tác toàn bộ 51 mẫu VIP & 58 mẫu Free</span>
            </a>
            <a href="${APP_PREFIX}editor.html" class="clb-quick-card">
              <strong>✏️ Studio Chỉnh Sửa</strong>
              <span>Đổi tên cặp đôi, ngày cưới, VietQR xem trước tức thì</span>
            </a>
            <a href="${APP_PREFIX}index.html?to=Kh%C3%A1ch+Qu%C3%BD+VIP" class="clb-quick-card">
              <strong>💍 Thiệp Live Mẫu</strong>
              <span>Trải nghiệm mở phong bì 3D, nhạc nền, gửi lời chúc & RSVP</span>
            </a>
            <a href="${APP_PREFIX}dashboard.html" class="clb-quick-card">
              <strong>📊 Quản Trị Khách & RSVP</strong>
              <span>Xem danh sách khách xác nhận, tính mâm cỗ, xuất Excel</span>
            </a>
            <a href="${APP_PREFIX}led.html" class="clb-quick-card">
              <strong>📺 Màn Hình LED 4K</strong>
              <span>6 hiệu ứng sân khấu tiệc cưới & lời chúc chạy trực tiếp</span>
            </a>
            <a href="${APP_PREFIX}tv_backdrop.html" class="clb-quick-card">
              <strong>🎬 Phông TV Lễ Dạm Ngõ</strong>
              <span>Slide trình chiếu Smart TV lễ ăn hỏi, vu quy, tân hôn</span>
            </a>
            <a href="${ROOT_PREFIX}tools-nen-anh.html" class="clb-quick-card">
              <strong>⚡ Nén Ảnh Cưới Nhanh</strong>
              <span>Giảm 85% dung lượng ảnh ngay trên trình duyệt</span>
            </a>
            <a href="javascript:void(0)" id="clbHubToFeedback" class="clb-quick-card">
              <strong>💬 Gửi Góp Ý Duyệt Web</strong>
              <span>Để lại nhận xét hoặc yêu cầu chỉnh sửa cho đội ngũ</span>
            </a>
          </div>
        </div>
      </div>
    `;
    hubWrap.addEventListener("click", closeVipHubModal);
    document.body.appendChild(hubWrap);

    // Bind events
    let currentRating = 5;
    document.getElementById("clbCloseFb").addEventListener("click", closeClientFeedbackModal);
    document.getElementById("clbCloseHub").addEventListener("click", closeVipHubModal);
    document.getElementById("clbHubToFeedback").addEventListener("click", function () {
      closeVipHubModal();
      openClientFeedbackModal();
    });

    document.querySelectorAll("#clbStarsRow .clb-star-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("#clbStarsRow .clb-star-btn").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        currentRating = parseInt(btn.getAttribute("data-rating"), 10) || 5;
      });
    });

    document.querySelectorAll(".clb-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const noteEl = document.getElementById("clbNoteInput");
        noteEl.value = (noteEl.value ? noteEl.value.trim() + " " : "") + chip.getAttribute("data-note");
        noteEl.focus();
      });
    });

    document.getElementById("clbSubmitFbBtn").addEventListener("click", function () {
      const reviewer = document.getElementById("clbReviewerName").value.trim() || "Khách hàng";
      const targetRef = document.getElementById("clbTargetRef").value.trim() || document.title.split("|")[0].trim();
      const note = document.getElementById("clbNoteInput").value.trim();
      if (!note) {
        showBridgeToast("⚠️ Vui lòng nhập nội dung góp ý hoặc bấm chọn nhanh ở trên!");
        document.getElementById("clbNoteInput").focus();
        return;
      }
      const list = getFeedbackList();
      list.unshift({
        id: "fb-" + Date.now(),
        reviewer: reviewer,
        target: targetRef,
        rating: currentRating,
        note: note,
        timestamp: new Date().toLocaleString("vi-VN")
      });
      saveFeedbackList(list);
      document.getElementById("clbNoteInput").value = "";
      renderFeedbackHistory();
      showBridgeToast("✅ Đã lưu góp ý của bạn! Cảm ơn phản hồi quý báu.");
    });

    document.getElementById("clbCopyFbBtn").addEventListener("click", function () {
      const list = getFeedbackList();
      if (!list.length) {
        showBridgeToast("Chưa có góp ý nào để sao chép!");
        return;
      }
      const lines = ["📋 TỔNG HỢP GÓP Ý DUYỆT WEB CƯỚI:"];
      list.forEach(function (item, i) {
        lines.push(`${i + 1}. [${"⭐".repeat(item.rating || 5)}] (${item.target}) ${item.reviewer}: "${item.note}" — ${item.timestamp}`);
      });
      const text = lines.join("\n");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showBridgeToast("📋 Đã sao chép toàn bộ góp ý để gửi qua Zalo/Messenger!");
        });
      }
    });
  }

  function renderFeedbackHistory() {
    const box = document.getElementById("clbFbHistory");
    const badge = document.getElementById("clbFabCount");
    const list = getFeedbackList();
    if (badge) badge.textContent = String(list.length);
    if (!box) return;

    if (list.length === 0) {
      box.innerHTML = `<div style="text-align:center;color:#8c8277;font-size:12px;padding:8px 0;">Chưa có góp ý nào được lưu trong phiên này. Hãy gửi nhận xét đầu tiên nhé!</div>`;
      return;
    }

    box.innerHTML = list.map(function (item) {
      return `
        <div class="clb-fb-item">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <strong>${escapeHtml(item.reviewer)} · <span style="color:#80142b;">${escapeHtml(item.target)}</span></strong>
            <span style="color:#b8860b;">${"★".repeat(item.rating || 5)}</span>
          </div>
          <div style="color:#332e2a;line-height:1.45;">${escapeHtml(item.note)}</div>
          <div style="font-size:11px;color:#998f85;margin-top:4px;">${escapeHtml(item.timestamp)}</div>
        </div>
      `;
    }).join("");
  }

  function openClientFeedbackModal(prefillTarget) {
    buildModals();
    const targetInput = document.getElementById("clbTargetRef");
    if (targetInput) {
      if (typeof prefillTarget === "string" && prefillTarget) {
        targetInput.value = prefillTarget;
      } else {
        const simModal = document.getElementById("simModal");
        const simCode = document.getElementById("simCodeBadge");
        if (simModal && simModal.classList.contains("active") && simCode) {
          targetInput.value = "Mẫu " + simCode.textContent.trim();
        } else {
          targetInput.value = document.title.split("|")[0].trim();
        }
      }
    }
    renderFeedbackHistory();
    document.getElementById("clbFeedbackBackdrop").classList.add("active");
  }

  function closeClientFeedbackModal() {
    const el = document.getElementById("clbFeedbackBackdrop");
    if (el) el.classList.remove("active");
  }

  function openVipHubModal() {
    buildModals();
    document.getElementById("clbVipHubBackdrop").classList.add("active");
  }

  function closeVipHubModal() {
    const el = document.getElementById("clbVipHubBackdrop");
    if (el) el.classList.remove("active");
  }

  window.openClientFeedbackModal = openClientFeedbackModal;
  window.openVipHubModal = openVipHubModal;

  // =========================================================================
  // MARKETING PAGES INTERACTIVE HYDRATION
  // =========================================================================
  function hydrateMarketingPages() {
    // 1. Wire Customer Service Floating FAB (.assistant_fab__kzaQQ)
    document.querySelectorAll(".assistant_fab__kzaQQ").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        openClientFeedbackModal();
      });
    });

    // 2. Wire Header "Đăng nhập", "Tạo thiệp", and Mobile Burger Menu
    document.querySelectorAll(".siteNav_account__M8WwW button, .siteNav_burger__oUA_G").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        openVipHubModal();
      });
    });

    document.querySelectorAll(".siteNav_cta__PRWoc").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        window.location.href = APP_PREFIX + "editor.html";
      });
    });

    // 3. Intercept Pricing / Register / Checkout links so no auth/payment wall blocks client
    document.querySelectorAll('a[href*="cinelove.me/register"], a[href*="cinelove.me/checkout"]').forEach(function (a) {
      const href = a.getAttribute("href") || "";
      let plan = "free";
      if (href.includes("basic")) plan = "basic";
      if (href.includes("premium")) plan = "premium";
      a.setAttribute("href", APP_PREFIX + "editor.html?plan=" + plan);
      a.removeAttribute("target");
      a.addEventListener("click", function () {
        showBridgeToast("✨ Đã kích hoạt gói " + plan.toUpperCase() + " miễn phí trên bản Demo!");
      });
    });

    // 4. Hydrate LED Marketing Page (man-hinh-led-dam-cuoi.html)
    const ledMain = document.querySelector(".led_ledMain__iOaCw");
    if (ledMain && !ledMain.querySelector(".clb-led-screen-fill")) {
      // Fix missing space in "Xem mẫu phông nền"
      const ghostBtn = document.querySelector(".led_ghostButton__aEF7u .led_wideOnly__SRF1c");
      if (ghostBtn && !ghostBtn.textContent.startsWith(" ")) {
        ghostBtn.textContent = " " + ghostBtn.textContent;
      }

      ledMain.innerHTML = `
        <div class="clb-led-screen-fill">
          <div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#dfba73;margin-bottom:6px;">LỄ THÀNH HÔN</div>
          <div style="font-family:Georgia,serif;font-size:clamp(20px,3.2vw,36px);font-weight:700;color:#fff;text-shadow:0 2px 16px rgba(223,186,115,0.5);">
            Trường Huy <span style="color:#dfba73;font-style:italic;">&amp;</span> Phương Thảo
          </div>
          <div style="margin-top:8px;font-size:12px;color:#e7dcc8;padding:3px 14px;border:1px solid rgba(223,186,115,0.4);border-radius:999px;">
            26 · 12 · 2026 &nbsp;|&nbsp; 18 Tháng 11 Bính Ngọ
          </div>
        </div>
      `;

      const sides = document.querySelectorAll(".led_ledSide__WcK_j");
      if (sides[0]) {
        sides[0].innerHTML = `
          <div class="clb-led-screen-fill" style="font-size:11px;">
            <div style="font-size:22px;color:#dfba73;margin-bottom:6px;">囍</div>
            <strong style="color:#dfba73;">NHÀ TRAI</strong>
            <span style="opacity:0.8;margin-top:4px;font-size:10px;">Ông Nguyễn Văn Hùng<br>Bà Trần Thị Mai</span>
          </div>`;
      }
      if (sides[1]) {
        sides[1].innerHTML = `
          <div class="clb-led-screen-fill" style="font-size:11px;">
            <div style="font-size:22px;color:#dfba73;margin-bottom:6px;">囍</div>
            <strong style="color:#dfba73;">NHÀ GÁI</strong>
            <span style="opacity:0.8;margin-top:4px;font-size:10px;">Ông Lê Minh Tuấn<br>Bà Phạm Thu Hương</span>
          </div>`;
      }

      // Wire the 3 LED aspect ratio switch buttons
      const stageScene = document.querySelector(".led_stageScene__tf3sK");
      const screensWrap = document.querySelector(".led_screens__W_o26");
      const ratioBtns = document.querySelectorAll(".led_ratioSwitch__vFiM8 button");
      ratioBtns.forEach(function (btn, idx) {
        btn.addEventListener("click", function () {
          ratioBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          if (idx === 0) {
            if (stageScene) stageScene.setAttribute("data-sides", "true");
            if (screensWrap) screensWrap.style.setProperty("--ratio", "1.7777777778");
          } else if (idx === 1) {
            if (stageScene) stageScene.setAttribute("data-sides", "false");
            if (screensWrap) screensWrap.style.setProperty("--ratio", "1.7777777778");
          } else {
            if (stageScene) stageScene.setAttribute("data-sides", "false");
            if (screensWrap) screensWrap.style.setProperty("--ratio", "1.3333333333");
          }
        });
      });

      // Populate 6 LED template preview cards
      const cardThemes = [
        { bg: "radial-gradient(circle at 50% 20%, #3a2610 0%, #120b04 70%)", accent: "#f4d078", sub: "✦ Mưa Sao Băng ✦" },
        { bg: "radial-gradient(circle at 60% 30%, #3d1860 0%, #12061f 75%)", accent: "#e8a8ff", sub: "🌌 Dải Ngân Hà" },
        { bg: "radial-gradient(circle at 50% 50%, #102048 0%, #030714 78%)", accent: "#9ec5ff", sub: "🌙 Bầu Trời Sao" },
        { bg: "radial-gradient(circle at 40% 40%, #12315c 0%, #040d1a 75%)", accent: "#7cc4ff", sub: "⭐ Tinh Tú Đêm" },
        { bg: "radial-gradient(circle at 50% 30%, #7a1124 0%, #2b040b 75%)", accent: "#ffd59e", sub: "🌹 Lụa Đỏ Hoàng Gia" },
        { bg: "radial-gradient(circle at 50% 35%, #52483e 0%, #1c1815 75%)", accent: "#fff3df", sub: "🕊️ Lụa Trắng Tinh Khôi" }
      ];
      document.querySelectorAll(".led_cardStage__UDqfq").forEach(function (stage, i) {
        const cfg = cardThemes[i % cardThemes.length];
        stage.innerHTML = `
          <div style="width:100%;height:100%;background:${cfg.bg};display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;color:#fff;text-align:center;">
            <span style="font-size:10px;letter-spacing:2px;color:${cfg.accent};text-transform:uppercase;">${cfg.sub}</span>
            <strong style="font-family:Georgia,serif;font-size:18px;margin:6px 0 4px;color:#fff;">Huy &amp; Thảo</strong>
            <span style="font-size:10px;opacity:0.75;">26 · 12 · 2026</span>
          </div>
        `;
      });
    }

    // 5. Hydrate Video Dam Ngo Page (video-dam-ngo.html)
    document.querySelectorAll('a[href*="cinelove.me/editor-video"]').forEach(function (a) {
      a.setAttribute("href", APP_PREFIX + "tv_backdrop.html");
      a.removeAttribute("target");
    });

    // 6. Hydrate Contact Page Email Copy Button (contact.html)
    document.querySelectorAll(".contact_email__fllBd button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const email = "cinelove.contact@gmail.com";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            showBridgeToast("✅ Đã sao chép email: " + email);
          });
        }
      });
    });
    document.querySelectorAll('a[href*="cinelove.me/ho-tro"]').forEach(function (a) {
      a.setAttribute("href", "javascript:void(0)");
      a.removeAttribute("target");
      a.addEventListener("click", function (e) {
        e.preventDefault();
        openClientFeedbackModal("Hỗ trợ trực tuyến");
      });
    });

    // 7. Hydrate Image Compressor Tool (tools-nen-anh.html)
    const compRoot = document.querySelector(".imageCompressor_tool__4ePYg");
    if (compRoot) {
      const fileInput = compRoot.querySelector('input[type="file"]');
      const dropzone = compRoot.querySelector(".imageCompressor_dropzone__OOwEz");
      const pickBtn = dropzone ? dropzone.querySelector("button") : null;

      let resultsBox = document.getElementById("clbCompressResults");
      if (!resultsBox) {
        resultsBox = document.createElement("div");
        resultsBox.id = "clbCompressResults";
        resultsBox.style.cssText = "max-width:760px;margin:18px auto 0;padding:0 16px;display:flex;flex-direction:column;gap:10px;";
        compRoot.appendChild(resultsBox);
      }

      function compressFiles(files) {
        if (!files || !files.length) return;
        Array.from(files).slice(0, 20).forEach(function (file) {
          if (!file.type.startsWith("image/")) {
            showBridgeToast("⚠️ Đã chọn tệp: " + file.name);
            return;
          }
          const reader = new FileReader();
          reader.onload = function (ev) {
            const img = new Image();
            img.onload = function () {
              const maxSide = 2048;
              let w = img.width;
              let h = img.height;
              if (w > maxSide || h > maxSide) {
                if (w >= h) { h = Math.round((h * maxSide) / w); w = maxSide; }
                else { w = Math.round((w * maxSide) / h); h = maxSide; }
              }
              const canvas = document.createElement("canvas");
              canvas.width = w;
              canvas.height = h;
              const ctx = canvas.getContext("2d");
              ctx.fillStyle = "#ffffff";
              ctx.fillRect(0, 0, w, h);
              ctx.drawImage(img, 0, 0, w, h);
              canvas.toBlob(function (blob) {
                if (!blob) return;
                const url = URL.createObjectURL(blob);
                const origKB = (file.size / 1024).toFixed(1);
                const newKB = (blob.size / 1024).toFixed(1);
                const savedPct = Math.max(5, Math.round((1 - blob.size / Math.max(1, file.size)) * 100));
                const outName = file.name.replace(/\.[^.]+$/, "") + "-compressed.jpg";

                const row = document.createElement("div");
                row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;background:#fff;border:1px solid #e5e5ea;border-radius:14px;padding:12px 16px;box-shadow:0 4px 12px rgba(0,0,0,0.04);";
                row.innerHTML = `
                  <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                    <img src="${url}" alt="" style="width:48px;height:48px;object-fit:cover;border-radius:8px;border:1px solid #eee;">
                    <div style="min-width:0;">
                      <div style="font-weight:700;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(outName)}</div>
                      <div style="font-size:12px;color:#1f7a4d;">${origKB} KB → <strong>${newKB} KB</strong> (${w}×${h}px · Giảm ${savedPct}%)</div>
                    </div>
                  </div>
                  <a href="${url}" download="${escapeHtml(outName)}" style="background:#d52f57;color:#fff;text-decoration:none;padding:8px 16px;border-radius:999px;font-size:13px;font-weight:700;white-space:nowrap;">⬇ Tải ảnh</a>
                `;
                resultsBox.prepend(row);
                showBridgeToast("⚡ Đã nén ảnh thành công: " + outName);
              }, "image/jpeg", 0.86);
            };
            img.src = ev.target.result;
          };
          reader.readAsDataURL(file);
        });
      }

      if (pickBtn && fileInput) {
        pickBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          fileInput.click();
        });
      }
      if (dropzone && fileInput) {
        dropzone.style.cursor = "pointer";
        dropzone.addEventListener("click", function () { fileInput.click(); });
        dropzone.addEventListener("dragover", function (e) { e.preventDefault(); dropzone.style.borderColor = "#d52f57"; });
        dropzone.addEventListener("dragleave", function () { dropzone.style.borderColor = ""; });
        dropzone.addEventListener("drop", function (e) {
          e.preventDefault();
          dropzone.style.borderColor = "";
          if (e.dataTransfer && e.dataTransfer.files) compressFiles(e.dataTransfer.files);
        });
        fileInput.addEventListener("change", function () { compressFiles(fileInput.files); });
      }
    }

    // 8. Hydrate Customer Showcase Cards (thiep-cuoi-khach-hang.html)
    const sampleSlugs = [
      "thiep-cuoi-44", "thiep-cuoi-61", "thiep-cuoi-42", "thiep-cuoi-39",
      "thiep-cuoi-47", "thiep-cuoi-46", "thiep-cuoi-38", "thiep-cuoi-1"
    ];
    document.querySelectorAll('a[href*="cinelove.me/showcase/"]').forEach(function (a, idx) {
      const cardTitleEl = a.querySelector("h3");
      const coupleTitle = cardTitleEl ? cardTitleEl.textContent.trim() : "Khách Hàng CineLove";
      const slug = sampleSlugs[idx % sampleSlugs.length];
      a.setAttribute("href", `${ROOT_PREFIX}temp/templates_rendered/${slug}.html?to=${encodeURIComponent("Quý Khách · " + coupleTitle)}`);
    });
  }

  function init() {
    if (document.querySelector(".floating-bottom-dock")) {
      document.body.classList.add("clb-has-bottom-dock");
    }
    injectStyles();
    buildModals();
    hydrateMarketingPages();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
