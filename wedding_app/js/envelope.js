/**
 * ENVELOPE.JS - MODULE PHONG BÌ THƯ TƯƠNG TÁC 3D & DẤU SÁP
 * Tái tạo chính xác hiệu ứng mở nắp phong bì và nhấc thư từ CineLove C44
 */
function initEnvelope(audioInstance) {
  const envelopeWrapper = document.getElementById("envelopeWrapper");
  const overlayEnvelope = document.getElementById("overlayEnvelope");
  const waxSeal = document.getElementById("waxSeal");

  if (!envelopeWrapper || !overlayEnvelope) return;

  let isOpened = false;

  const handleOpenEnvelope = () => {
    if (isOpened) return;
    isOpened = true;

    // 1. Phản hồi rung xúc giác trên điện thoại di động
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(50);
    }

    // 2. Kích hoạt phát nhạc nền ngay khi chạm mở thư
    if (audioInstance) {
      audioInstance.play();
    }

    // 3. Hiệu ứng bóc dấu sáp & bắn pháo hoa giấy vàng (Confetti & Petals Burst)
    if (waxSeal) {
      waxSeal.style.animation = "sealBreak 0.6s forwards";
    }
    if (typeof launchWeddingConfetti === "function") {
      setTimeout(launchWeddingConfetti, 150);
    }

    // 4. Chuyển trạng thái phong bì sang "open" (lật nắp 180 độ, nhấc lá thư lên)
    envelopeWrapper.classList.remove("close");
    envelopeWrapper.classList.add("open");

    // 5. Sau khi phong bì mở và thư nhô lên hoàn chỉnh, mờ dần overlay để vào trang chính
    setTimeout(() => {
      overlayEnvelope.classList.add("hide-overlay");
      document.body.style.overflow = "auto";
    }, 2200);
  };

  // Lắng nghe click / touch vào phong bì hoặc con dấu sáp
  envelopeWrapper.addEventListener("click", handleOpenEnvelope);
  envelopeWrapper.addEventListener("touchstart", handleOpenEnvelope, { passive: true });
}

