/**
 * COUNTDOWN.JS - ĐỒNG HỒ ĐẾM NGƯỢC NGÀY CƯỚI
 */
function initCountdown(targetDateString) {
  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minutesEl = document.getElementById("cdMinutes");
  const secondsEl = document.getElementById("cdSeconds");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  if (window.__weddingCountdownTimer) {
    clearInterval(window.__weddingCountdownTimer);
  }

  let targetDate = new Date(targetDateString).getTime();
  if (isNaN(targetDate)) {
    targetDate = new Date("2026-12-26T18:00:00").getTime();
  }

  function update() {
    const now = Date.now();
    const distance = targetDate - now;

    if (distance <= 0) {
      daysEl.innerText = "00";
      hoursEl.innerText = "00";
      minutesEl.innerText = "00";
      secondsEl.innerText = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.innerText = days < 10 ? "0" + days : String(days);
    hoursEl.innerText = hours < 10 ? "0" + hours : String(hours);
    minutesEl.innerText = minutes < 10 ? "0" + minutes : String(minutes);
    secondsEl.innerText = seconds < 10 ? "0" + seconds : String(seconds);
  }

  update();
  window.__weddingCountdownTimer = setInterval(update, 1000);
}
