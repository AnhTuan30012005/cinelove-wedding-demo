/**
 * APP.JS - BỘ ĐIỀU PHỐI CHÍNH CỦA THIỆP CƯỚI
 * Ráp nối cấu hình config.js, cá nhân hóa URL (?to=...), VietQR, và các module
 */
function escapeHtml(str) {
  if (!str) return "";
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[m]);
}

function resolveThemeName(raw) {
  if (!raw) return "";
  const val = raw.toLowerCase().trim();
  const valid = ["classic-ivory", "modern-navy", "vintage-rustic", "cinematic-dark"];
  if (valid.includes(val)) return val;
  if (["c1", "c53", "tng1"].includes(val)) return "modern-navy";
  if (["c47", "c2", "c23", "c24", "c37", "c48", "c55", "c-xanh"].includes(val)) return "vintage-rustic";
  if (["bw1", "c7"].includes(val)) return "cinematic-dark";
  return "classic-ivory";
}

document.addEventListener("DOMContentLoaded", () => {
  // 0. Khởi tạo Theme giao diện (Multi-themes: classic-ivory, modern-navy, vintage-rustic, cinematic-dark)
  const urlTheme = new URLSearchParams(window.location.search).get("theme");
  const selectedTheme = resolveThemeName(urlTheme) || WEDDING_CONFIG.theme || "classic-ivory";
  document.body.setAttribute("data-theme", selectedTheme);

  // 1. Khởi tạo Trình phát nhạc nền
  const audioApp = new WeddingAudio(WEDDING_CONFIG.music.src);
  window.__weddingAudioApp = audioApp;

  // 2. Khởi tạo Phong bì thư 3D
  initEnvelope(audioApp);

  // 3. Khởi tạo Đồng hồ đếm ngược
  initCountdown(WEDDING_CONFIG.eventDate.solar);

  // 4. Khởi tạo RSVP & Clipboard
  initRSVP();

  // 5. Cá nhân hóa tên khách mời từ URL (?to=... hoặc ?guest=...)
  handlePersonalizedGuestName();

  // 6. Hiển thị thông tin thiệp từ WEDDING_CONFIG
  renderWeddingData();

  // 7. Lắng nghe PostMessage từ Simulator Kho Mẫu (Đổi tên khách / Đổi nhạc)
  window.addEventListener("message", (e) => {
    if (!e.data) return;
    if (e.data.type === "CHANGE_GUEST") {
      handlePersonalizedGuestName(e.data.name || "");
    } else if (e.data.type === "CHANGE_AUDIO" && e.data.file) {
      const audioEl = document.getElementById("weddingAudio");
      if (audioEl) {
        audioEl.src = e.data.file === "wedding-song.mp3"
          ? "assets/music/wedding-song.mp3"
          : "../temp/mp3/" + e.data.file;
        audioEl.play().catch(() => { });
      }
    }
  });
});

/**
 * MODULE 1.3: CÁ NHÂN HÓA TÊN KHÁCH MỜI
 * Đọc tham số ?to=Anh+Nam hoặc ?guest=Chị+Lan trên URL
 */
function handlePersonalizedGuestName(overrideName) {
  const urlParams = new URLSearchParams(window.location.search);
  const rawGuestName = (typeof overrideName === "string")
    ? overrideName
    : (urlParams.get("to") || urlParams.get("guest"));

  const guestNameElement = document.getElementById("guestNameDisplay");
  const guestGreetingBar = document.getElementById("guestGreetingBar");
  const envGuestBadge = document.getElementById("envelopeGuestName");
  const rsvpNameInput = document.getElementById("rsvpName");
  const modalWishSender = document.getElementById("modalWishSender");

  if (rawGuestName && rawGuestName.trim()) {
    const cleanGuestName = decodeURIComponent(rawGuestName.replace(/\+/g, " ")).trim();
    if (guestNameElement) {
      guestNameElement.innerText = cleanGuestName;
    }
    if (guestGreetingBar) {
      guestGreetingBar.style.display = "block";
    }
    if (envGuestBadge) {
      envGuestBadge.innerText = `💌 Kính mời: ${cleanGuestName}`;
      envGuestBadge.style.display = "inline-block";
    }
    if (rsvpNameInput && !rsvpNameInput.value) {
      rsvpNameInput.value = cleanGuestName;
    }
    if (modalWishSender && !modalWishSender.value) {
      modalWishSender.value = cleanGuestName;
    }
  } else {
    if (guestGreetingBar) {
      guestGreetingBar.style.display = "none";
    }
    if (envGuestBadge) {
      envGuestBadge.style.display = "none";
    }
  }
}

/**
 * HIỂN THỊ DỮ LIỆU TỪ WEDDING_CONFIG VÀO DOM
 */
function renderWeddingData() {
  // Tên cặp đôi
  const coupleNames = `${WEDDING_CONFIG.groom.name} & ${WEDDING_CONFIG.bride.name}`;
  document.title = `${coupleNames} - Thiệp Cưới Online`;

  const heroNamesEl = document.getElementById("heroCoupleNames");
  if (heroNamesEl) {
    heroNamesEl.innerHTML = `${WEDDING_CONFIG.groom.name} <span>&</span> ${WEDDING_CONFIG.bride.name}`;
  }

  // Phong bì thư
  const envCoupleEl = document.getElementById("envelopeCoupleNames");
  if (envCoupleEl) {
    envCoupleEl.innerHTML = `${WEDDING_CONFIG.groom.name} & ${WEDDING_CONFIG.bride.name}`;
  }

  // Ngày cưới hiển thị
  const solarDateEl = document.getElementById("heroSolarDate");
  const lunarDateEl = document.getElementById("heroLunarDate");
  if (solarDateEl) solarDateEl.innerText = WEDDING_CONFIG.eventDate.solarDisplay;
  if (lunarDateEl) lunarDateEl.innerText = WEDDING_CONFIG.eventDate.lunarDisplay;

  // Thông tin phụ mẫu hai bên
  const groomFatherEl = document.getElementById("groomFather");
  const groomMotherEl = document.getElementById("groomMother");
  const groomChildRole = document.getElementById("groomChildRole");
  const groomNameEl = document.getElementById("groomFullName");

  if (groomFatherEl) groomFatherEl.innerText = WEDDING_CONFIG.groom.father;
  if (groomMotherEl) groomMotherEl.innerText = WEDDING_CONFIG.groom.mother;
  if (groomChildRole) groomChildRole.innerText = WEDDING_CONFIG.groom.role;
  if (groomNameEl) groomNameEl.innerText = WEDDING_CONFIG.groom.fullName;

  const brideFatherEl = document.getElementById("brideFather");
  const brideMotherEl = document.getElementById("brideMother");
  const brideChildRole = document.getElementById("brideChildRole");
  const brideNameEl = document.getElementById("brideFullName");

  if (brideFatherEl) brideFatherEl.innerText = WEDDING_CONFIG.bride.father;
  if (brideMotherEl) brideMotherEl.innerText = WEDDING_CONFIG.bride.mother;
  if (brideChildRole) brideChildRole.innerText = WEDDING_CONFIG.bride.role;
  if (brideNameEl) brideNameEl.innerText = WEDDING_CONFIG.bride.fullName;

  // Render Danh sách sự kiện (Lễ Vu Quy & Tiệc Cưới)
  renderEvents();

  // Render Hộp mừng cưới VietQR
  renderBankCards();

  // Render Album Ảnh Cưới (Module 1.5)
  renderGallery();

  // Render Dải Ảnh Cuộn Phim 35mm (CineLove C44 Signature)
  renderFilmstrip();
}

/**
 * RENDER DANH SÁCH LỊCH TRÌNH SỰ KIỆN
 */
function renderEvents() {
  const container = document.getElementById("eventsContainer");
  if (!container) return;

  container.innerHTML = "";
  WEDDING_CONFIG.events.forEach((ev) => {
    const card = document.createElement("div");
    card.className = "event-card";
    const iconSrc = (ev.title && ev.title.includes("VU QUY")) ? "assets/images/icon-ring.png" : "assets/images/icon-cheers.png";
    card.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
        <span class="event-time-badge">${ev.time}</span>
        <img src="${iconSrc}" alt="Event Icon" style="width: 34px; height: 34px; object-fit: contain;" />
      </div>
      <h3 class="event-name">${ev.title}</h3>
      <p class="event-venue">${ev.venue}</p>
      <p class="event-address">${ev.address}</p>
      <div class="event-actions">
        <a href="${ev.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
          📍 Chỉ đường Google Maps
        </a>
        <button type="button" class="btn btn-primary" onclick="downloadCalendarEvent('${ev.calendarTitle}', '${ev.venue}', '${ev.address}', '${WEDDING_CONFIG.eventDate.solar}')">
          📅 Thêm vào Lịch
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

/**
 * RENDER HỘP MỪNG CƯỚI VIETQR ĐỘNG (CHUẨN NAPAS 24/7)
 */
function renderBankCards() {
  const container = document.getElementById("bankCardsContainer");
  if (!container) return;

  container.innerHTML = "";
  WEDDING_CONFIG.bankAccounts.forEach((acc) => {
    // URL sinh mã VietQR chuẩn Napas 24/7 tự động
    const qrUrl = `https://img.vietqr.io/image/${acc.bankBin}-${acc.accountNumber}-compact2.png?amount=0&addInfo=Mung%20cuoi%20${encodeURIComponent(WEDDING_CONFIG.groom.name + " " + WEDDING_CONFIG.bride.name)}&accountName=${encodeURIComponent(acc.name)}`;

    const card = document.createElement("div");
    card.className = "bank-card";
    card.innerHTML = `
      <span class="bank-owner-badge">Mừng cưới ${acc.owner}</span>
      <img src="${qrUrl}" alt="VietQR ${acc.bankName}" class="bank-qr-img" loading="lazy" />
      <div class="bank-info-row">
        <strong>Ngân hàng:</strong> <span>${acc.bankName}</span>
      </div>
      <div class="bank-info-row">
        <strong>Chủ TK:</strong> <span>${acc.name}</span>
      </div>
      <div class="bank-info-row">
        <strong>Số TK:</strong> <span>${acc.accountNumber}</span>
        <button type="button" class="copy-btn" onclick="copyAccountNumber('${acc.accountNumber}', '${acc.bankName}')">Sao chép</button>
      </div>
    `;
    container.appendChild(card);
  });
}

/**
 * MODULE 1.5: ALBUM ẢNH CƯỚI & TRÌNH XEM PHÓNG TO (LIGHTBOX GALLERY)
 */
let currentLightboxIndex = 0;

function renderGallery() {
  const container = document.getElementById("galleryGrid");
  if (!container || !WEDDING_CONFIG.gallery) return;

  container.innerHTML = "";
  WEDDING_CONFIG.gallery.forEach((src, idx) => {
    const item = document.createElement("div");
    item.className = "gallery-item";
    item.innerHTML = `<img src="${src}" alt="Ảnh cưới ${idx + 1}" loading="lazy" />`;
    item.addEventListener("click", () => openLightbox(idx));
    container.appendChild(item);
  });
}

function renderFilmstrip() {
  const track = document.getElementById("filmstripTrack");
  if (!track || !WEDDING_CONFIG.gallery) return;

  track.innerHTML = "";
  // Nhân 3 lần danh sách ảnh để cuộn vô tận mượt mà
  const loopPhotos = [...WEDDING_CONFIG.gallery, ...WEDDING_CONFIG.gallery, ...WEDDING_CONFIG.gallery];

  loopPhotos.forEach((src, idx) => {
    const frame = document.createElement("div");
    frame.className = "film-frame";
    frame.innerHTML = `
      <img src="${src}" alt="Ảnh cuộn phim ${idx + 1}" loading="lazy" />
      <span class="film-label">▲ ${20 + (idx % 12)} KODAK 400</span>
    `;
    frame.addEventListener("click", () => openLightbox(idx % WEDDING_CONFIG.gallery.length));
    track.appendChild(frame);
  });
}

function openLightbox(index) {
  const gallery = WEDDING_CONFIG.gallery || [];
  if (!gallery.length) return;

  currentLightboxIndex = (index + gallery.length) % gallery.length;
  const modal = document.getElementById("lightboxModal");
  const img = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");

  if (modal && img) {
    img.src = gallery[currentLightboxIndex];
    if (caption) {
      caption.innerText = `Khoảnh khắc ${currentLightboxIndex + 1} / ${gallery.length}`;
    }
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Khóa cuộn trang khi đang xem ảnh
  }
}

function closeLightbox(e) {
  if (e) e.stopPropagation();
  const modal = document.getElementById("lightboxModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = ""; // Khôi phục cuộn trang
  }
}

function navigateLightbox(dir, e) {
  if (e) e.stopPropagation();
  const gallery = WEDDING_CONFIG.gallery || [];
  if (!gallery.length) return;

  openLightbox(currentLightboxIndex + dir);
}

// Bắt phím ESC và Mũi tên bàn phím cho Lightbox
document.addEventListener("keydown", (e) => {
  const modal = document.getElementById("lightboxModal");
  if (modal && modal.classList.contains("active")) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") navigateLightbox(-1);
    if (e.key === "ArrowRight") navigateLightbox(1);
    return;
  }

  if (e.key === "Escape") {
    closeWishesModal();
    closeGiftModal();
    closeShareModal();
  }
});

/* ==========================================================================
   MODULE CINELOVE: FLOATING BOTTOM DOCK & INTERACTIVE MODALS
   ========================================================================== */

// 1. Quản lý Cánh hoa rơi (Falling Petals Ambient)
function togglePetals() {
  if (window.petalsManager) {
    const isRunning = window.petalsManager.toggle();
    const label = document.getElementById("petalToggleLabel");
    if (label) {
      label.innerText = isRunning ? "Hoa bay" : "Tắt hoa";
    }
    if (typeof showToast === "function") {
      showToast(isRunning ? "🌸 Đã bật hiệu ứng cánh hoa bay" : "Đã tạm dừng cánh hoa");
    }
  }
}

// 2. Modal Lời Chúc (Wishes Wall)
const INITIAL_WISHES = [
  { sender: "Anh Tuấn & Gia Đình", time: "Vừa xong", message: "Chúc hai em trăm năm hạnh phúc, đầu bạc răng long, mãi giữ được nụ cười rạng rỡ này nhé!" },
  { sender: "Thanh Hằng (Bạn Cấp 3)", time: "10 phút trước", message: "Nhìn hai bạn hạnh phúc quá! Chúc tổ ấm nhỏ luôn rộn rã tiếng cười và sớm có tin vui nha!" },
  { sender: "Minh Quân & Nhóm Bạn Thân", time: "1 giờ trước", message: "Cuối cùng ngày này cũng tới! Chúc Trường Huy & Phương Thảo luôn gắn kết, cùng nhau vượt mọi thăng trầm!" }
];

function getStoredWishes() {
  try {
    const raw = localStorage.getItem("cinelove_wishes");
    return raw ? JSON.parse(raw) : INITIAL_WISHES;
  } catch (_) {
    return INITIAL_WISHES;
  }
}

function openWishesModal() {
  const modal = document.getElementById("wishesModal");
  if (!modal) return;
  renderWishesStream();
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeWishesModal(e) {
  if (e) e.stopPropagation();
  const modal = document.getElementById("wishesModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function renderWishesStream() {
  const container = document.getElementById("wishesStreamContainer");
  if (!container) return;

  const wishes = getStoredWishes();
  container.innerHTML = "";

  wishes.forEach(w => {
    const item = document.createElement("div");
    item.className = "wish-item";
    item.innerHTML = `
      <div class="wish-header-line">
        <span class="wish-sender-name">${w.sender}</span>
        <span class="wish-time-tag">${w.time}</span>
      </div>
      <p class="wish-message-text">${w.message}</p>
    `;
    container.appendChild(item);
  });
}

function insertQuickWish(text) {
  const input = document.getElementById("modalWishContent");
  if (input) {
    input.value = text;
    input.focus();
  }
}

// Lắng nghe gửi lời chúc từ modal
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("modalWishForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const senderInput = document.getElementById("modalWishSender");
    const contentInput = document.getElementById("modalWishContent");

    const sender = senderInput.value.trim();
    const message = contentInput.value.trim();

    if (!sender || !message) return;

    const wishes = getStoredWishes();
    wishes.unshift({
      sender: sender,
      time: "Vừa xong",
      message: message
    });

    localStorage.setItem("cinelove_wishes", JSON.stringify(wishes));
    renderWishesStream();
    renderSideWishes();

    contentInput.value = "";
    if (typeof showToast === "function") {
      showToast("💌 Đã gửi lời chúc phúc thành công!");
    }
  });
});

// 3. Modal Mừng Cưới (VietQR Dialog)
function openGiftModal() {
  const modal = document.getElementById("giftModal");
  if (!modal) return;

  const container = document.getElementById("modalBankCardsContainer");
  if (container && (!container.children || container.children.length === 0)) {
    container.innerHTML = "";
    WEDDING_CONFIG.bankAccounts.forEach(acc => {
      const qrUrl = `https://img.vietqr.io/image/${acc.bankBin}-${acc.accountNumber}-compact2.png?amount=0&addInfo=Mung%20cuoi%20${encodeURIComponent(WEDDING_CONFIG.groom.name + " " + WEDDING_CONFIG.bride.name)}&accountName=${encodeURIComponent(acc.name)}`;
      const card = document.createElement("div");
      card.className = "bank-card";
      card.style.marginBottom = "14px";
      card.innerHTML = `
        <span class="bank-owner-badge">Mừng cưới ${acc.owner}</span>
        <img src="${qrUrl}" alt="VietQR ${acc.bankName}" class="bank-qr-img" loading="lazy" />
        <div class="bank-info-row">
          <strong>Ngân hàng:</strong> <span>${acc.bankName}</span>
        </div>
        <div class="bank-info-row">
          <strong>Chủ TK:</strong> <span>${acc.name}</span>
        </div>
        <div class="bank-info-row">
          <strong>Số TK:</strong> <span>${acc.accountNumber}</span>
          <button type="button" class="copy-btn" onclick="copyAccountNumber('${acc.accountNumber}', '${acc.bankName}')">Sao chép</button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeGiftModal(e) {
  if (e) e.stopPropagation();
  const modal = document.getElementById("giftModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

// 4. Modal Chia Sẻ & Mã QR Link (Share Dialog)
function openShareModal() {
  const modal = document.getElementById("shareModal");
  if (!modal) return;

  const currentUrl = window.location.href;
  const qrImg = document.getElementById("shareQrImg");
  const linkInput = document.getElementById("shareLinkInput");

  if (linkInput) linkInput.value = currentUrl;
  if (qrImg) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(currentUrl)}`;
  }

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeShareModal(e) {
  if (e) e.stopPropagation();
  const modal = document.getElementById("shareModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function copyShareLink() {
  const currentUrl = window.location.href;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(currentUrl).then(() => {
      if (typeof showToast === "function") showToast("📋 Đã sao chép liên kết thiệp cưới!");
    }).catch(() => {
      if (typeof showToast === "function") showToast(currentUrl);
    });
  } else {
    const input = document.getElementById("shareLinkInput");
    if (input) {
      input.select();
      document.execCommand("copy");
      if (typeof showToast === "function") showToast("📋 Đã sao chép liên kết thiệp cưới!");
    }
  }
}

function triggerNativeShare() {
  if (navigator.share) {
    navigator.share({
      title: `${WEDDING_CONFIG.groom.name} & ${WEDDING_CONFIG.bride.name} - Thiệp Cưới Online`,
      text: "Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi!",
      url: window.location.href
    }).catch((err) => console.log("User cancelled share:", err));
  } else {
    copyShareLink();
  }
}



// ============================================================================
// CINELOVE DESKTOP 3-COLUMN FEED CONTROLLER
// ============================================================================

function activateTab(tabName) {
  const tabWishes = document.getElementById('tabBtnWishes');
  const tabPhone = document.getElementById('tabBtnPhone');
  const panelWishes = document.getElementById('panelBodyWishes');
  const panelPhone = document.getElementById('panelBodyPhone');
  const composer = document.querySelector('.feedLayout_composer__jG6zI');

  if (tabName === 'wishes') {
    if (tabWishes) { tabWishes.classList.add('active'); tabWishes.setAttribute('aria-selected', 'true'); }
    if (tabPhone) { tabPhone.classList.remove('active'); tabPhone.setAttribute('aria-selected', 'false'); }
    if (panelWishes) panelWishes.style.display = 'block';
    if (panelPhone) panelPhone.style.display = 'none';
    if (composer) composer.style.display = 'flex';
  } else {
    if (tabWishes) { tabWishes.classList.remove('active'); tabWishes.setAttribute('aria-selected', 'false'); }
    if (tabPhone) { tabPhone.classList.add('active'); tabPhone.setAttribute('aria-selected', 'true'); }
    if (panelWishes) panelWishes.style.display = 'none';
    if (panelPhone) panelPhone.style.display = 'block';
    if (composer) composer.style.display = 'none';
  }
}

function renderSideWishes() {
  const listEl = document.getElementById('sideWishesList');
  const countEl = document.getElementById('sideWishesCount');
  if (!listEl) return;

  const wishes = getStoredWishes();
  if (countEl) {
    countEl.textContent = `${wishes.length} lời chúc hạnh phúc`;
  }

  listEl.innerHTML = wishes.map((w) => {
    const initial = (w.sender || 'K').charAt(0).toUpperCase();
    return `
      <li class="feedLayout_wish__lDCH6">
        <div class="feedLayout_wishAvatar__C_nQe">${initial}</div>
        <div class="feedLayout_wishBody__NrIPu">
          <p class="feedLayout_wishName__6ssZ1">${escapeHtml(w.sender || 'Khách Quý')}</p>
          <p class="feedLayout_wishText__OhxWy">${escapeHtml(w.message)}</p>
          <p class="feedLayout_wishTime__rVU4P">${escapeHtml(w.time || 'Vừa xong')}</p>
        </div>
      </li>
    `;
  }).join('');
}

function sendSideWish() {
  const input = document.getElementById('sideComposerInput');
  if (!input) return;
  const msg = input.value.trim();
  if (!msg) return;

  const urlGuest = new URLSearchParams(window.location.search).get('to');
  const sender = urlGuest || 'Khách Quý';

  const wishes = getStoredWishes();
  wishes.unshift({
    sender: sender,
    message: msg,
    time: 'Vừa xong'
  });

  try {
    localStorage.setItem('cinelove_wishes', JSON.stringify(wishes));
  } catch (err) {
    console.error('Storage error:', err);
  }

  input.value = '';
  renderSideWishes();
  renderWishesStream();
  if (typeof showToast === 'function') {
    showToast('💌 Đã gửi lời chúc phúc thành công!');
  }
  if (typeof launchWeddingConfetti === 'function') {
    launchWeddingConfetti();
  }
}

function scrollCardStep(amount) {
  const scroller = document.getElementById('appScrollRoot');
  if (scroller) {
    scroller.scrollBy({ top: amount, behavior: 'smooth' });
  }
}

function scrollToTop() {
  const scroller = document.getElementById('appScrollRoot');
  if (scroller) {
    scroller.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Expose globally
window.activateTab = activateTab;
window.renderSideWishes = renderSideWishes;
window.renderWishesStream = renderWishesStream;
window.renderWeddingData = renderWeddingData;
window.renderEvents = renderEvents;
window.renderBankCards = renderBankCards;
window.sendSideWish = sendSideWish;
window.scrollCardStep = scrollCardStep;
window.scrollToTop = scrollToTop;

// Hook desktop feed elements on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  const sideTitle = document.getElementById('sideWeddingTitle');
  if (sideTitle && typeof WEDDING_CONFIG !== 'undefined') {
    sideTitle.textContent = `${WEDDING_CONFIG.groom.name} & ${WEDDING_CONFIG.bride.name} Wedding`;
  }
  const coverPhoto = (typeof WEDDING_CONFIG !== 'undefined' && WEDDING_CONFIG.gallery && WEDDING_CONFIG.gallery[0])
    ? WEDDING_CONFIG.gallery[0]
    : 'assets/images/hero.webp';
  const sideCover = document.getElementById('sideCoverImg');
  if (sideCover) {
    sideCover.src = coverPhoto;
  }
  const railAvatar = document.getElementById('railAvatar');
  if (railAvatar) {
    railAvatar.src = coverPhoto;
  }
  const sidePhoneQr = document.getElementById('sidePhoneQr');
  if (sidePhoneQr) {
    sidePhoneQr.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(window.location.href)}`;
  }
  renderSideWishes();
});
