/**
 * AUDIO.JS - TRÌNH PHÁT NHẠC NỀN THÔNG MINH
 * Vượt rào cản cấm Autoplay của iOS Safari và Android Chrome
 */
class WeddingAudio {
  constructor(audioSrc) {
    this.audio = new Audio(audioSrc);
    this.audio.loop = true;
    this.isPlaying = false;
    this.discElement = document.getElementById("musicDisc");
    this.controllerElement = document.getElementById("musicController");

    this.init();
  }

  init() {
    if (!this.controllerElement) return;

    // Bấm vào nút đĩa nhạc nổi để bật/tắt
    this.controllerElement.addEventListener("click", () => {
      this.toggle();
    });

    // Lắng nghe sự kiện audio thực tế để đồng bộ hiệu ứng xoay đĩa
    this.audio.addEventListener("play", () => {
      this.isPlaying = true;
      if (this.discElement) {
        this.discElement.classList.add("spinning");
        this.discElement.classList.remove("paused");
      }
    });

    this.audio.addEventListener("pause", () => {
      this.isPlaying = false;
      if (this.discElement) {
        this.discElement.classList.add("paused");
      }
    });
  }

  play() {
    if (!this.audio) return;
    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.isPlaying = true;
        })
        .catch((err) => {
          console.log("[Audio] Chờ tương tác người dùng để phát nhạc:", err);
        });
    }
  }

  pause() {
    if (!this.audio) return;
    this.audio.pause();
    this.isPlaying = false;
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }
}

