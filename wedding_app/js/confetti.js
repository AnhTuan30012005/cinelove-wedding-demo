/**
 * CONFETTI.JS & PETALS.JS - HIỆU ỨNG PHÁO HOA GIẤY VÀNG & CÁNH HOA HỒNG RƠI AMBIENT
 * Tái tạo hiệu ứng lễ hội và không gian lãng mạn chuẩn CineLove
 */

// ============================================================================
// 1. PHÁO HOA GIẤY VÀNG & CÁNH HOA BUNG RA KHI MỞ DẤU SÁP
// ============================================================================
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
    "#80142b", // Đỏ rượu vang
    "#e63946", // Đỏ hồng tình yêu
    "#ffffff", // Trắng tinh khôi
    "#ffd1dc"  // Hồng pastel
  ];

  const particleCount = 85;
  const particles = [];
  const originX = width / 2;
  const originY = height / 2;

  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 8 + 4;
    particles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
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
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size / 2, p.size / 3, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    });

    if (activeParticles > 0 && Date.now() - startTime < 4000) {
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

// ============================================================================
// 2. HIỆU ỨNG CÁNH HOA BAY AMBIENT LIÊN TỤC (FALLING PETALS CANVAS)
// ============================================================================
class FallingPetalsManager {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.petals = [];
    this.isRunning = false;
    this.animId = null;
    this.count = 22; // Số lượng cánh hoa vừa phải để mượt mà 60fps
    this.width = window.innerWidth;
    this.height = window.innerHeight;
  }

  init() {
    if (this.canvas) return;

    this.canvas = document.createElement("canvas");
    this.canvas.id = "ambientPetalsCanvas";
    this.canvas.style.position = "fixed";
    this.canvas.style.top = "0";
    this.canvas.style.left = "0";
    this.canvas.style.width = "100vw";
    this.canvas.style.height = "100vh";
    this.canvas.style.pointerEvents = "none";
    this.canvas.style.zIndex = "990";
    this.canvas.style.transition = "opacity 0.5s ease";
    document.body.appendChild(this.canvas);

    this.ctx = this.canvas.getContext("2d");
    this.resize();

    window.addEventListener("resize", () => this.resize());

    // Khởi tạo các cánh hoa
    this.petals = [];
    for (let i = 0; i < this.count; i++) {
      this.petals.push(this.createPetal(true));
    }

    this.start();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  createPetal(initial = false) {
    return {
      x: Math.random() * this.width,
      y: initial ? Math.random() * this.height : -20 - Math.random() * 50,
      size: Math.random() * 8 + 7,
      speedY: Math.random() * 1.2 + 0.8,
      speedX: Math.random() * 0.8 - 0.4,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 1.5,
      oscillation: Math.random() * Math.PI * 2,
      oscillationSpeed: Math.random() * 0.02 + 0.015,
      opacity: Math.random() * 0.4 + 0.45,
      color: Math.random() > 0.4 ? "#fca5a5" : "#f472b6" // Hồng phấn nhẹ nhàng
    };
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    if (this.canvas) this.canvas.style.opacity = "1";

    const loop = () => {
      if (!this.isRunning) return;
      this.ctx.clearRect(0, 0, this.width, this.height);

      this.petals.forEach((p) => {
        p.oscillation += p.oscillationSpeed;
        p.x += Math.sin(p.oscillation) * 0.9 + p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        if (p.y > this.height + 25 || p.x < -30 || p.x > this.width + 30) {
          Object.assign(p, this.createPetal(false));
        }

        this.ctx.save();
        this.ctx.globalAlpha = p.opacity;
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);

        // Vẽ cánh hoa cong mềm mại
        this.ctx.fillStyle = p.color;
        this.ctx.beginPath();
        this.ctx.moveTo(0, -p.size);
        this.ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.6, p.size * 0.8, p.size * 0.6, 0, p.size);
        this.ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.6, -p.size * 0.8, -p.size * 0.6, 0, -p.size);
        this.ctx.fill();

        this.ctx.restore();
      });

      this.animId = requestAnimationFrame(loop);
    };

    loop();
  }

  stop() {
    this.isRunning = false;
    if (this.animId) cancelAnimationFrame(this.animId);
    if (this.canvas) {
      this.canvas.style.opacity = "0";
      setTimeout(() => {
        if (!this.isRunning && this.ctx) {
          this.ctx.clearRect(0, 0, this.width, this.height);
        }
      }, 500);
    }
  }

  toggle() {
    if (this.isRunning) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }
}

// Khởi tạo global instance
window.petalsManager = new FallingPetalsManager();
