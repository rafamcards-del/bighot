// =====================================================================
// 1. SINTETIZADOR DE ÁUDIO RETRÔ 8-BIT (WEB AUDIO API)
// =====================================================================
class SoundManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  playTone(
    freqStart,
    freqEnd,
    duration,
    type = "square",
    volume = 0.12,
    delay = 0,
  ) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd && freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(20, freqEnd),
          now + duration,
        );
      }

      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) {}
  }

  playNoise(duration = 0.12, volume = 0.15) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1100;

      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime;
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start(now);
      noise.stop(now + duration);
    } catch (e) {}
  }

  jump(isBig = false) {
    if (isBig) {
      this.playTone(180, 520, 0.18, "square", 0.11);
    } else {
      this.playTone(260, 680, 0.15, "square", 0.11);
    }
  }

  coin() {
    this.playTone(987.77, 987.77, 0.08, "square", 0.11, 0);
    this.playTone(1318.51, 1318.51, 0.22, "square", 0.11, 0.07);
  }

  powerupAppear() {
    const notes = [330, 392, 494, 587, 659, 784];
    notes.forEach((n, i) =>
      this.playTone(n, n, 0.06, "triangle", 0.14, i * 0.05),
    );
  }

  powerup() {
    const notes = [262, 330, 392, 523, 392, 523, 659, 784, 1046];
    notes.forEach((n, i) =>
      this.playTone(n, n, 0.07, "square", 0.1, i * 0.055),
    );
  }

  stomp() {
    this.playTone(320, 95, 0.11, "triangle", 0.18);
    this.playTone(500, 180, 0.07, "square", 0.08, 0.02);
  }

  kick() {
    this.playTone(220, 480, 0.09, "square", 0.12);
  }

  fireball() {
    this.playTone(680, 220, 0.09, "sawtooth", 0.1);
    this.playTone(900, 380, 0.06, "square", 0.06, 0.02);
  }

  bump() {
    this.playTone(140, 65, 0.09, "triangle", 0.18);
  }

  breakBlock() {
    this.playNoise(0.14, 0.18);
    this.playTone(180, 70, 0.1, "square", 0.1);
  }

  shrink() {
    const notes = [520, 440, 360, 280, 200];
    notes.forEach((n, i) =>
      this.playTone(n, n * 0.85, 0.08, "sawtooth", 0.1, i * 0.06),
    );
  }

  die() {
    const notes = [494, 587, 523, 440, 392, 330, 262, 196];
    notes.forEach((n, i) =>
      this.playTone(n, n * 0.9, 0.11, "square", 0.12, i * 0.09),
    );
  }

  flagpole() {
    const notes = [392, 523, 659, 784, 659, 784, 1046];
    notes.forEach((n, i) =>
      this.playTone(n, n, 0.11, "square", 0.11, i * 0.09),
    );
  }

  victory() {
    const notes = [523, 659, 784, 1046, 784, 1046, 1318];
    notes.forEach((n, i) =>
      this.playTone(n, n, 0.14, "square", 0.11, i * 0.11),
    );
  }

  oneUp() {
    const notes = [330, 392, 659, 523, 587, 784];
    notes.forEach((n, i) => this.playTone(n, n, 0.08, "square", 0.1, i * 0.07));
  }

  bossHit() {
    this.playTone(220, 80, 0.14, "sawtooth", 0.16);
    this.playTone(440, 160, 0.1, "square", 0.1, 0.04);
  }

  bossShoot() {
    this.playTone(180, 75, 0.18, "sawtooth", 0.13);
  }

  bossDefeat() {
    const notes = [262, 220, 196, 165, 147, 131, 110];
    notes.forEach((n, i) =>
      this.playTone(n, n * 0.7, 0.16, "sawtooth", 0.14, i * 0.1),
    );
    this.playNoise(0.35, 0.2);
  }
}

const sound = new SoundManager();
