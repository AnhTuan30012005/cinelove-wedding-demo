/**
 * AUDIO.JS - TRÌNH PHÁT NHẠC NỀN THÔNG MINH ĐỒNG BỘ CHUẨN CINELOVE C44
 * Tự động phát khi mở thiệp, hỗ trợ cấm Autoplay iOS Safari, Android Chrome và hiệu ứng đĩa quay mrotate
 */
class WeddingAudio {
  constructor(audioSrc) {
    // Tìm audio element có sẵn hoặc tạo mới
    const existingAudio = document.getElementById("weddingAudio");
    this.audio = existingAudio || new Audio(audioSrc);
    this.audio.loop = true;
    this.isPlaying = false;
    this.shouldAutoPlay = false;

    // Hỗ trợ cả hai selector
    this.wrapper = document.getElementById("audio-control-wrapper") || document.getElementById("audioControlWrapper");
    this.toggleBtn = document.getElementById("audioToggle") || document.querySelector(".audio-toggle");
    this.cancelSlash = document.getElementById("audioCancelSlash") || document.querySelector(".icon-cancel");

    this.init();
  }

  init() {
    const triggerEl = this.toggleBtn || this.wrapper;
    if (triggerEl) {
      triggerEl.addEventListener("click", (e) => {
        e.stopPropagation();
        this.toggle();
      });
    }

    // Lắng nghe sự kiện audio thực tế
    this.audio.addEventListener("play", () => {
      this.isPlaying = true;
      this.updateVisuals(true);
    });

    this.audio.addEventListener("pause", () => {
      this.isPlaying = false;
      this.updateVisuals(false);
    });

    // Fallback: tương tác đầu tiên trên window
    const resumeOnInteraction = () => {
      if (!this.isPlaying && this.shouldAutoPlay) {
        this.play();
      }
      window.removeEventListener("click", resumeOnInteraction);
      window.removeEventListener("touchstart", resumeOnInteraction);
    };
    window.addEventListener("click", resumeOnInteraction, { once: true });
    window.addEventListener("touchstart", resumeOnInteraction, { once: true });

    window.toggleAudio = () => this.toggle();
  }

  updateVisuals(playing) {
    if (this.toggleBtn) {
      if (playing) {
        this.toggleBtn.classList.add("mrotate");
        this.toggleBtn.classList.remove("paused");
      } else {
        this.toggleBtn.classList.remove("mrotate");
        this.toggleBtn.classList.add("paused");
      }
    }

    if (this.cancelSlash) {
      this.cancelSlash.style.display = playing ? "none" : "flex";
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
          console.log("[Audio] Chờ tương tác để phát nhạc:", err);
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
