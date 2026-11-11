/**
 * ENVELOPE.JS - MODULE PHONG BÌ THƯ TƯƠNG TÁC 3D & DẤU SÁP CHUẨN CINELOVE C44
 * Tái tạo chính xác 100% hiệu ứng mở nắp phong bì và nhấc thư từ CineLove
 */
function initEnvelope(audioInstance) {
  const overlay = document.getElementById("envelopeStageOverlay") || document.getElementById("overlayEnvelope");
  const container = document.getElementById("envelopeContainer") || document.getElementById("envelopeWrapper");
  const waxSeal = document.querySelector(".wax-seal") || document.getElementById("waxSeal");

  if (!overlay || !container) return;

  let isOpened = false;

  const handleOpenEnvelope = (e) => {
    if (isOpened) return;
    if (e && e.target && e.target.closest && (e.target.closest("#audio-control-wrapper") || e.target.closest("#audioControlWrapper"))) return;
    isOpened = true;

    // 1. Phản hồi rung xúc giác trên điện thoại di động
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      try { navigator.vibrate(50); } catch (_) {}
    }

    // 2. Kích hoạt phát nhạc nền ngay khi chạm mở thư
    if (audioInstance) {
      audioInstance.play();
    }

    // 3. Khởi chạy pháo hoa giấy & cánh hoa rơi
    if (waxSeal) {
      waxSeal.style.opacity = "0";
      waxSeal.style.pointerEvents = "none";
    }
    if (typeof launchWeddingConfetti === "function") {
      setTimeout(launchWeddingConfetti, 150);
    }
    if (window.petalsManager) {
      setTimeout(() => window.petalsManager.init(), 1000);
    }

    // 4. Chuyển trạng thái phong bì sang "open" (lật nắp 180 độ, nhấc lá thư lên, tim bay)
    container.classList.remove("close");
    container.classList.add("open");

    // 5. Sau khi phong bì mở và thư nhô lên hoàn chỉnh, mờ dần overlay để vào thiệp chính
    setTimeout(() => {
      overlay.classList.add("opened");
      overlay.classList.add("hide-overlay");
    }, 2200);
  };

  // Lắng nghe click / touch vào phong bì hoặc overlay
  container.addEventListener("click", handleOpenEnvelope);
  container.addEventListener("touchstart", handleOpenEnvelope, { passive: true });
  overlay.addEventListener("click", (e) => {
    if (!isOpened) handleOpenEnvelope(e);
  });

  window.openCineloveEnvelope = handleOpenEnvelope;
}
