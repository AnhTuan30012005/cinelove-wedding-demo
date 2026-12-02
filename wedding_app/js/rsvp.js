/**
 * RSVP.JS - XỬ LÝ PHẢN HỒI THAM DỰ, SỔ LƯU BÚT & WEBHOOK TELEGRAM/GOOGLE SHEETS
 */

// 1. Toast Thông Báo Nổi
function showToast(message) {
  let toast = document.getElementById("toastNotice");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toastNotice";
    toast.className = "toast-notice";
    document.body.appendChild(toast);
  }

  toast.innerText = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// 2. Sao chép số tài khoản một chạm
function copyAccountNumber(accountNumber, bankName) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(accountNumber).then(() => {
      showToast(`Đã sao chép STK ${bankName}: ${accountNumber}`);
    }).catch(() => {
      showToast(`Số tài khoản: ${accountNumber}`);
    });
  } else {
    const tempInput = document.createElement("input");
    tempInput.value = accountNumber;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
    showToast(`Đã sao chép STK: ${accountNumber}`);
  }
}

// 3. Tải file lịch cưới .ics chuẩn quốc tế
function downloadCalendarEvent(title, venue, address, startDateStr) {
  const startDate = new Date(startDateStr);
  const endDate = new Date(startDate.getTime() + 3 * 60 * 60 * 1000);

  const formatICSDate = (date) => {
    return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  };

  const icsContent = 
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//CineLove Clone//Wedding App//VI
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
UID:${Date.now()}@wedding.app
DTSTAMP:${formatICSDate(new Date())}
DTSTART:${formatICSDate(startDate)}
DTEND:${formatICSDate(endDate)}
SUMMARY:${title}
DESCRIPTION:Trân trọng kính mời quý khách đến chung vui tại ${venue}!
LOCATION:${address}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute("download", "thiep-cuoi.ics");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast("Đã tải lịch cưới .ics về điện thoại!");
}

// 4. Gửi thông báo đến Telegram Bot của Cô Dâu Chú Rể
async function sendTelegramNotification(payload) {
  if (!WEDDING_CONFIG.webhook?.telegram?.enabled) return;

  const { botToken, chatId } = WEDDING_CONFIG.webhook.telegram;
  if (!botToken || !chatId || botToken.includes("YOUR_")) return;

  const text = 
`💌 *CÓ KHÁCH XÁC NHẬN THAM DỰ MỚI!*
━━━━━━━━━━━━━━━━━━━━
👤 *Khách mời:* ${payload.name}
📞 *Số ĐT:* ${payload.phone || "Không có"}
${payload.status === "Tham dự" ? "❤️" : "💌"} *Trạng thái:* *${payload.status}*
👥 *Người đi cùng:* +${payload.companions}
⏰ *Tham dự:* ${payload.session}
💬 *Lời chúc:*
_"${payload.wish || "Chúc hai bạn trăm năm hạnh phúc!"}"_
━━━━━━━━━━━━━━━━━━━━
📅 Thời gian: ${payload.timestamp}`;

  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: "Markdown",
      }),
    });
    console.log("[RSVP] Đã gửi thông báo Telegram thành công!");
  } catch (err) {
    console.warn("[RSVP] Lỗi gửi Telegram:", err);
  }
}

// 5. Gửi dữ liệu về Google Sheets qua Apps Script Webhook
async function sendGoogleSheetsWebhook(payload) {
  if (!WEDDING_CONFIG.webhook?.googleSheets?.enabled) return;

  const { endpointUrl } = WEDDING_CONFIG.webhook.googleSheets;
  if (!endpointUrl || endpointUrl.includes("YOUR_")) return;

  try {
    await fetch(endpointUrl, {
      method: "POST",
      mode: "no-cors", // Google Apps Script yêu cầu no-cors khi redirect
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    console.log("[RSVP] Đã đồng bộ Google Sheets!");
  } catch (err) {
    console.warn("[RSVP] Lỗi đồng bộ Google Sheets:", err);
  }
}

// 6. Quản lý & Render Sổ Lưu Bút (Blessing Wall)
function getStoredBlessings() {
  const custom = JSON.parse(localStorage.getItem("wedding_blessings") || "[]");
  return [...custom, ...(WEDDING_CONFIG.initialBlessings || [])];
}

function renderBlessingWall() {
  const container = document.getElementById("blessingsList");
  if (!container) return;

  const blessings = getStoredBlessings();
  container.innerHTML = "";

  if (blessings.length === 0) {
    container.innerHTML = `<p style="text-align: center; color: var(--text-muted); font-size: 0.85rem; padding: 20px 0;">Hãy là người đầu tiên gửi lời chúc đến đôi bạn trẻ nhé!</p>`;
    return;
  }

  blessings.forEach((b, index) => {
    const card = document.createElement("div");
    card.className = "blessing-card";

    // Avatar chữ cái đầu
    const initial = b.sender ? b.sender.charAt(0).toUpperCase() : "❤️";

    card.innerHTML = `
      <div class="blessing-avatar">${initial}</div>
      <div class="blessing-content-wrap">
        <div class="blessing-header">
          <h4 class="blessing-author">${b.sender}</h4>
          <span class="blessing-time">${b.time || "Vừa xong"}</span>
        </div>
        <p class="blessing-text">${b.content}</p>
        <div class="blessing-footer">
          <button type="button" class="like-blessing-btn" data-index="${index}" onclick="likeBlessing(${index})">
            ❤️ <span class="like-count">${b.likes || 1}</span>
          </button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function likeBlessing(index) {
  const blessings = getStoredBlessings();
  if (blessings[index]) {
    blessings[index].likes = (blessings[index].likes || 1) + 1;
    // Cập nhật lại list lưu trữ
    const custom = JSON.parse(localStorage.getItem("wedding_blessings") || "[]");
    if (index < custom.length) {
      custom[index].likes = blessings[index].likes;
      localStorage.setItem("wedding_blessings", JSON.stringify(custom));
    }
    renderBlessingWall();
  }
}

// 7. Khởi Tạo Form RSVP & Lắng Nghe Submit
function initRSVP() {
  const choiceButtons = document.querySelectorAll(".choice-btn");
  let selectedChoice = "attending";

  choiceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      choiceButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedChoice = btn.getAttribute("data-choice");
    });
  });

  const rsvpForm = document.getElementById("rsvpForm");
  if (rsvpForm) {
    rsvpForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("rsvpName").value.trim();
      const phone = document.getElementById("rsvpPhone") ? document.getElementById("rsvpPhone").value.trim() : "";
      const session = document.getElementById("rsvpSession") ? document.getElementById("rsvpSession").value : "Tiệc Cưới Chính";
      const companions = document.getElementById("rsvpCompanions").value;
      const wish = document.getElementById("rsvpWish").value.trim();

      if (!name) {
        showToast("Vui lòng nhập họ và tên của bạn!");
        return;
      }

      const payload = {
        name,
        phone,
        status: selectedChoice === "attending" ? "Tham dự" : "Không thể tham dự",
        companions: companions || "0",
        session,
        wish: wish || "Chúc hai bạn trăm năm hạnh phúc!",
        timestamp: new Date().toLocaleString("vi-VN"),
      };

      // 1. Gửi Webhook tức thì về Telegram & Google Sheets
      sendTelegramNotification(payload);
      sendGoogleSheetsWebhook(payload);

      // Lưu trữ phản hồi vào LocalStorage cho Bảng Quản Trị (Dashboard)
      const currentRsvps = JSON.parse(localStorage.getItem("wedding_rsvps") || "[]");
      currentRsvps.unshift({
        id: "rsvp-" + Date.now(),
        ...payload
      });
      localStorage.setItem("wedding_rsvps", JSON.stringify(currentRsvps));

      // 2. Thêm lời chúc vào Sổ Lưu Bút & Cột Phải (Đồng bộ cinelove_wishes + wedding_blessings)
      if (payload.wish) {
        const newBlessing = {
          id: "blessing-" + Date.now(),
          sender: name,
          content: payload.wish,
          time: "Vừa xong",
          likes: 1
        };
        const currentBlessings = JSON.parse(localStorage.getItem("wedding_blessings") || "[]");
        currentBlessings.unshift(newBlessing);
        localStorage.setItem("wedding_blessings", JSON.stringify(currentBlessings));
        renderBlessingWall();

        try {
          const currentSideWishes = typeof getStoredWishes === "function"
            ? getStoredWishes()
            : JSON.parse(localStorage.getItem("cinelove_wishes") || "[]");
          currentSideWishes.unshift({
            sender: name,
            message: payload.wish,
            time: "Vừa xong"
          });
          localStorage.setItem("cinelove_wishes", JSON.stringify(currentSideWishes));
          if (typeof window.renderSideWishes === "function") window.renderSideWishes();
          if (typeof window.renderWishesStream === "function") window.renderWishesStream();
        } catch (_) {}
      }

      showToast("Cảm ơn bạn đã gửi xác nhận & lời chúc phúc!");
      
      // Giữ lại tên, chỉ xóa lời chúc
      document.getElementById("rsvpWish").value = "";
    });
  }

  // Render Sổ Lưu Bút ban đầu
  renderBlessingWall();
}
