/**
 * CẤU HÌNH DỮ LIỆU THIỆP CƯỚI - WEDDING INVITATION CONFIG
 * Người dùng chỉ cần chỉnh sửa thông tin trong file này để thay đổi toàn bộ nội dung thiệp.
 */
const WEDDING_CONFIG = {
  // Giao diện màu sắc chủ đạo (Module Giai đoạn 4: Multi-themes)
  // Các tùy chọn: "classic-ivory" (Đỏ rượu vang & Vàng kim), "modern-navy" (Xanh Navy hiện đại), 
  //              "vintage-rustic" (Nâu mộc hoài cổ), "cinematic-dark" (Đen huyền bí sang trọng)
  theme: "classic-ivory",

  // Thông tin Cô dâu & Chú rể
  groom: {
    name: "Trường Huy",
    fullName: "Nguyễn Trường Huy",
    father: "Nguyễn Văn Hùng",
    mother: "Trần Thị Mai",
    role: "Trưởng nam",
    avatar: "assets/images/groom-bride.jpg",
    phone: "0909998988",
  },
  bride: {
    name: "Phương Thảo",
    fullName: "Lê Phương Thảo",
    father: "Lê Minh Tuấn",
    mother: "Phạm Thu Hương",
    role: "Ái nữ",
    avatar: "assets/images/groom-bride.jpg",
    phone: "0912345678",
  },

  // Thời gian tổ chức hôn lễ
  eventDate: {
    solar: "2026-11-28T18:00:00", // Định dạng YYYY-MM-DDTHH:mm:ss
    solarDisplay: "Thứ Bảy, 28 Tháng 11, 2026",
    lunarDisplay: "Ngày 20 tháng 10 năm Bính Ngọ (Âm lịch)",
  },

  // Địa điểm & Lễ cưới
  events: [
    {
      id: "vu_quy",
      title: "LỄ VU QUY (TƯ GIA NHÀ GÁI)",
      time: "09:00 - 28.11.2026",
      venue: "Tư gia Nhà Gái",
      address: "123 Đường Nguyễn Thị Minh Khai, Phường 6, Quận 3, TP. Hồ Chí Minh",
      mapUrl: "https://maps.google.com/?q=123+Nguyen+Thi+Minh+Khai+District+3+HCM",
      calendarTitle: "Lễ Vu Quy - Trường Huy & Phương Thảo",
    },
    {
      id: "thanh_hon",
      title: "TIỆC CƯỚI (TRUNG TÂM HỘI NGHỊ)",
      time: "18:00 - 28.11.2026",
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
    startTime: 0, // Giây bắt đầu (nếu muốn tua vào điệp khúc)
  },

  // Cấu hình Ngân hàng Mừng Cưới (VietQR Napas 247)
  bankAccounts: [
    {
      owner: "Chú Rể",
      name: "NGUYEN TRUONG HUY",
      bankName: "Techcombank",
      bankBin: "970407", // Mã BIN Techcombank
      accountNumber: "9099989888",
    },
    {
      owner: "Cô Dâu",
      name: "LE PHUONG THAO",
      bankName: "Vietcombank",
      bankBin: "970436", // Mã BIN Vietcombank
      accountNumber: "1018889999",
    }
  ],

  // Album ảnh cưới
  gallery: [
    "assets/images/hero.webp",
    "assets/images/groom-bride.jpg",
    "assets/images/hero.webp",
    "assets/images/groom-bride.jpg"
  ],

  // Lời ngỏ
  message: {
    quote: "Tình yêu không phải là nhìn nhau, mà là cùng nhau nhìn về một hướng.",
    invitationText: "Trân trọng kính mời quý khách đến chung vui cùng gia đình chúng tôi trong ngày trọng đại nhất cuộc đời."
  },

  // Cấu hình Webhook Thông báo RSVP
  webhook: {
    // 1. Tự động gửi tin nhắn báo về Telegram của Cô dâu Chú rể (Miễn phí 100%)
    telegram: {
      enabled: false, // Bật thành true sau khi điền token và chatId
      botToken: "YOUR_TELEGRAM_BOT_TOKEN", // Lấy từ @BotFather
      chatId: "YOUR_TELEGRAM_CHAT_ID",     // Lấy từ @userinfobot
    },

    // 2. Tự động ghi danh sách khách vào Google Sheets (Miễn phí 100%)
    googleSheets: {
      enabled: false, // Bật thành true sau khi triển khai Google Apps Script
      endpointUrl: "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL",
    }
  },

  // Lời chúc mẫu ban đầu hiển thị trên Sổ lưu bút (Blessing Wall)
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
