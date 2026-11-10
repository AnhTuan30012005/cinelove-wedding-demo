/**
 * CONFETTI.JS - HIỆU ỨNG PHÁO HOA GIẤY VÀNG & CÁNH HOA HỒNG (CANVAS PHYSICS)
 * Bắn ra từ tâm con dấu sáp khi mở phong bì thiệp cưới
 */

function launchWeddingConfetti() {
  const canvas = document.createElement("canvas");
  canvas.id = "confettiCanvas";
  canvas.style.position = "fixed";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.width = "100vw";
  canvas.style.height = "100vh";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "9999";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const colors = [
    "#c5a059", // Vàng kim (Gold)
    "#dfb76c", // Vàng nhũ sáng
    "#80142b", // Đỏ rượu vang (Burgundy)
    "#e63946", // Đỏ hồng tình yêu
    "#ffffff", // Trắng tinh khôi
    "#ffd1dc"  // Hồng pastel
  ];

  const particleCount = 90;
  const particles = [];

  // Vị trí bắn: chính giữa màn hình (nơi con dấu sáp bung ra)
  const originX = width / 2;
  const originY = height / 2;

  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 9 + 4;
    particles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4, // Lực đẩy lên trên
      gravity: 0.22,
      drag: 0.96,
      size: Math.random() * 7 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 8,
      wobble: Math.random() * 10,
      opacity: 1,
      shape: Math.random() > 0.4 ? "rect" : "petal"
    });
  }

  let animationFrame;
  const startTime = Date.now();

  function update() {
    ctx.clearRect(0, 0, width, height);

    let activeParticles = 0;
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.rotation += p.rotationSpeed;
      p.wobble += 0.08;

      // Mờ dần sau 2 giây
      const elapsed = Date.now() - startTime;
      if (elapsed > 1800) {
        p.opacity -= 0.02;
      }

      if (p.opacity > 0 && p.y < height + 50) {
        activeParticles++;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);

        ctx.fillStyle = p.color;
        if (p.shape === "rect") {
          // Mảnh giấy kim tuyến hình chữ nhật
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          // Cánh hoa hồng rơi
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size / 2, p.size / 3, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    });

    if (activeParticles > 0 && Date.now() - startTime < 4200) {
      animationFrame = requestAnimationFrame(update);
    } else {
      cancelAnimationFrame(animationFrame);
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    }
  }

  update();
}
