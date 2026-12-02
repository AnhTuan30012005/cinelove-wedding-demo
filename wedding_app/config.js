/**
 * CẤU HÌNH DỮ LIỆU THIỆP CƯỚI - WEDDING INVITATION CONFIG
 * Người dùng chỉ cần chỉnh sửa thông tin trong file này hoặc qua Studio Editor.
 */
const WEDDING_CONFIG = {
  // Giao diện màu sắc chủ đạo: "classic-ivory" | "modern-navy" | "vintage-rustic" | "cinematic-dark"
  theme: "classic-ivory",

  // Thông tin Cô dâu & Chú rể
  groom: {
    name: "Trường Huy",
    fullName: "Nguyễn Trường Huy",
    father: "Nguyễn Văn Hùng",
    mother: "Trần Thị Mai",
    role: "Trưởng nam",
    avatar: "assets/images/couples/02b13afa-cab7-42f8-9b6f-323a1686a55a.JPG",
    phone: "0909998988",
  },
  bride: {
    name: "Phương Thảo",
    fullName: "Lê Phương Thảo",
    father: "Lê Minh Tuấn",
    mother: "Phạm Thu Hương",
    role: "Ái nữ",
    avatar: "assets/images/couples/09a5bf26-64d1-4b11-afd1-35f1c11f0dc3.JPG",
    phone: "0912345678",
  },

  // Thời gian tổ chức hôn lễ (tương lai để đồng hồ đếm ngược chạy thực tế)
  eventDate: {
    solar: "2026-12-26T18:00:00",
    solarDisplay: "Thứ Bảy, 26 Tháng 12, 2026",
    lunarDisplay: "Ngày 18 tháng 11 năm Bính Ngọ (Âm lịch)",
    solarFull: "Thứ Bảy, 26 Tháng 12, 2026",
    lunar: "Ngày 18 tháng 11 năm Bính Ngọ (Âm lịch)",
  },

  // Địa điểm & Lễ cưới
  events: [
    {
      id: "vu_quy",
      title: "LỄ VU QUY (TƯ GIA NHÀ GÁI)",
      time: "09:00 - 26.12.2026",
      venue: "Tư gia Nhà Gái",
      address: "123 Đường Nguyễn Thị Minh Khai, Phường 6, Quận 3, TP. Hồ Chí Minh",
      mapUrl: "https://maps.google.com/?q=123+Nguyen+Thi+Minh+Khai+District+3+HCM",
      calendarTitle: "Lễ Vu Quy - Trường Huy & Phương Thảo",
    },
    {
      id: "thanh_hon",
      title: "TIỆC CƯỚI (TRUNG TÂM HỘI NGHỊ)",
      time: "18:00 - 26.12.2026",
      venue: "Trung tâm Hội nghị Tiệc cưới White Palace",
      address: "194 Hoàng Văn Thụ, Phường 9, Quận Phú Nhuận, TP. Hồ Chí Minh",
      mapUrl: "https://maps.google.com/?q=White+Palace+194+Hoang+Van+Thu+Phu+Nhuan",
      calendarTitle: "Tiệc Cưới - Trường Huy & Phương Thảo",
    }
  ],

  // Cấu hình Âm nhạc
  music: {
    src: "assets/music/wedding-song.mp3",
    title: "Close To You - Wedding Melody",
    autoPlayOnOpen: true,
    startTime: 0,
  },

  // Cấu hình Ngân hàng Mừng Cưới (VietQR Napas 247)
  bankAccounts: [
    {
      owner: "Chú Rể",
      name: "NGUYEN TRUONG HUY",
      bankName: "Techcombank",
      bankBin: "970407",
      accountNumber: "9099989888",
    },
    {
      owner: "Cô Dâu",
      name: "LE PHUONG THAO",
      bankName: "Vietcombank",
      bankBin: "970436",
      accountNumber: "1018889999",
    }
  ],

  // Album ảnh cưới đa dạng
  gallery: [
    "assets/images/hero.webp",
    "assets/images/groom-bride.jpg",
    "assets/images/couples/02b13afa-cab7-42f8-9b6f-323a1686a55a.JPG",
    "assets/images/couples/09a5bf26-64d1-4b11-afd1-35f1c11f0dc3.JPG",
    "assets/images/couples/1cb099be-99f7-4a81-824c-b6a77269d5cc.JPG",
    "assets/images/couples/4995d8b9-9894-43b3-9e3e-21831cf05f9d.jpg",
    "assets/images/couples/5fe60aed-0181-40fb-83ee-364f995993e2.JPG",
    "assets/images/couples/683ff3cc-232e-4b18-bfb6-a7db61afa2b0.JPG"
  ],

  // Cột mốc Chuyện Tình Yêu (Love Story Timeline)
  loveStory: [
    {
      date: "Mùa Thu 2022",
      title: "Lần Đầu Gặp Gỡ",
      desc: "Một buổi chiều mưa bất chợt tại quán cà phê nhỏ ở Sài Gòn đã đưa hai ánh mắt chạm nhau lần đầu tiên.",
      image: "assets/images/couples/02b13afa-cab7-42f8-9b6f-323a1686a55a.JPG"
    },
    {
      date: "Tháng 03, 2024",
      title: "Chuyến Đi Thanh Xuân",
      desc: "Cùng nhau đón bình minh trên biển xanh và nhận ra đối phương chính là mảnh ghép bình yên nhất của cuộc đời.",
      image: "assets/images/couples/1cb099be-99f7-4a81-824c-b6a77269d5cc.JPG"
    },
    {
      date: "Tháng 08, 2026",
      title: "Lời Cầu Hôn Ngọt Ngào",
      desc: "Dưới ánh nến lung linh, chiếc nhẫn lấp lánh cùng lời hứa đồng hành trọn đời đã nhận được cái gật đầu hạnh phúc.",
      image: "assets/images/couples/4995d8b9-9894-43b3-9e3e-21831cf05f9d.jpg"
    },
    {
      date: "26 · 12 · 2026",
      title: "Về Chung Một Nhà",
      desc: "Khép lại hành trình hẹn hò để mở ra chương mới rực rỡ nhất — ngày chúng mình chính thức gọi nhau hai tiếng Gia Đình.",
      image: "assets/images/hero.webp"
    }
  ],

  // Lời ngỏ
  message: {
    quote: "Tình yêu không phải là nhìn nhau, mà là cùng nhau nhìn về một hướng.",
    invitationText: "Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi trong ngày trọng đại nhất cuộc đời."
  },

  // Cấu hình Webhook Thông báo RSVP
  webhook: {
    telegram: {
      enabled: false,
      botToken: "YOUR_TELEGRAM_BOT_TOKEN",
      chatId: "YOUR_TELEGRAM_CHAT_ID",
    },
    googleSheets: {
      enabled: false,
      endpointUrl: "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL",
    }
  },

  // Lời chúc mẫu ban đầu
  initialBlessings: [
    {
      id: "blessing-1",
      sender: "Gia đình Bác Hai",
      content: "Chúc hai cháu trăm năm hạnh phúc, răng long đầu bạc, sớm sinh quý tử nhé!",
      time: "2 giờ trước",
      likes: 12
    },
    {
      id: "blessing-2",
      sender: "Nhóm Bạn Đại Học",
      content: "Mừng ngày trọng đại của đôi bạn trẻ! Chúc hai bạn mãi ngọt ngào và hạnh phúc như ngày đầu tiên!",
      time: "5 giờ trước",
      likes: 8
    }
  ]
};

// Tự động đồng bộ dữ liệu tùy chỉnh từ Studio Editor (localStorage: cinelove_custom_config)
(function syncStudioCustomConfig() {
  try {
    const raw = localStorage.getItem("cinelove_custom_config");
    if (raw) {
      const custom = JSON.parse(raw);
      if (custom.theme) WEDDING_CONFIG.theme = custom.theme;
      if (custom.groom) Object.assign(WEDDING_CONFIG.groom, custom.groom);
      if (custom.bride) Object.assign(WEDDING_CONFIG.bride, custom.bride);
      if (custom.eventDate) {
        Object.assign(WEDDING_CONFIG.eventDate, custom.eventDate);
        WEDDING_CONFIG.eventDate.solarFull = WEDDING_CONFIG.eventDate.solarDisplay;
        WEDDING_CONFIG.eventDate.lunar = WEDDING_CONFIG.eventDate.lunarDisplay;
      }
      if (Array.isArray(custom.events) && custom.events.length) {
        WEDDING_CONFIG.events = custom.events;
      }
      if (Array.isArray(custom.bankAccounts) && custom.bankAccounts.length) {
        WEDDING_CONFIG.bankAccounts = custom.bankAccounts;
      }
    }
  } catch (_) {}
  if (typeof window !== "undefined") {
    window.WEDDING_CONFIG = WEDDING_CONFIG;
  }
})();
