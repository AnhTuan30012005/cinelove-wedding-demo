/**
 * AUDIO.JS - TRÌNH PHÁT NHẠC NỀN THÔNG MINH ĐỒNG BỘ CHUẨN CINELOVE
 * Hỗ trợ cấm Autoplay iOS Safari, Android Chrome và hiệu ứng đĩa quay mrotate
 */
class WeddingAudio {
  constructor(audioSrc) {
    this.audio = new Audio(audioSrc);
    this.audio.loop = true;
    this.isPlaying = false;
    
    // Hỗ trợ cả 2 dạng selector (CineLove authentic và legacy)
    this.wrapper = document.getElementById("audioControlWrapper") || document.getElementById("musicController");
    this.toggleBtn = document.getElementById("audioToggle") || document.getElementById("musicDisc");
    this.cancelSlash = document.getElementById("audioCancelSlash");

    this.init();
  }

  init() {
    if (!this.wrapper && !this.toggleBtn) return;

    const triggerEl = this.toggleBtn || this.wrapper;
    triggerEl.addEventListener("click", (e) => {
      e.stopPropagation();
      this.toggle();
    });

    // Lắng nghe sự kiện audio thực tế
    this.audio.addEventListener("play", () => {
      this.isPlaying = true;
      this.updateVisuals(true);
    });

    this.audio.addEventListener("pause", () => {
      this.isPlaying = false;
      this.updateVisuals(false);
    });

    // Fallback: khi người dùng tương tác lần đầu trên trang, tự động kích hoạt nếu trước đó bị block
    const resumeOnInteraction = () => {
      if (!this.isPlaying && this.shouldAutoPlay) {
        this.play();
      }
      window.removeEventListener("click", resumeOnInteraction);
      window.removeEventListener("touchstart", resumeOnInteraction);
    };
    window.addEventListener("click", resumeOnInteraction, { once: true });
    window.addEventListener("touchstart", resumeOnInteraction, { once: true });
  }

  updateVisuals(playing) {
    if (this.toggleBtn) {
      if (playing) {
        this.toggleBtn.classList.add("mrotate");
        this.toggleBtn.classList.add("spinning");
        this.toggleBtn.classList.remove("paused");
      } else {
        this.toggleBtn.classList.remove("mrotate");
        this.toggleBtn.classList.add("paused");
      }
    }

    if (this.cancelSlash) {
      this.cancelSlash.style.display = playing ? "none" : "block";
    }
  }

  play() {
    if (!this.audio) return;
    this.shouldAutoPlay = true;
    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.isPlaying = true;
          this.updateVisuals(true);
        })
        .catch((err) => {
          console.log("[Audio] Chờ tương tác người dùng để phát nhạc:", err);
          this.updateVisuals(false);
        });
    }
  }

  pause() {
    if (!this.audio) return;
    this.shouldAutoPlay = false;
    this.audio.pause();
    this.isPlaying = false;
    this.updateVisuals(false);
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }
}
