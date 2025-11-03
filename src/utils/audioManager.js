// Audio Manager using Web Audio API
class AudioManager {
  constructor() {
    this.audioContext = null;
    this.enabled = true;
    this.initialized = false;

    // Load sound enabled state from localStorage
    const savedState = localStorage.getItem('soundEnabled');
    if (savedState !== null) {
      this.enabled = savedState === 'true';
    }
  }

  // Initialize audio context (must be called after user interaction)
  init() {
    if (!this.initialized) {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.initialized = true;
    }
  }

  // Play food eat sound
  playFoodSound() {
    if (!this.enabled || !this.initialized) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 0.1);
  }

  // Play game over sound
  playGameOverSound() {
    if (!this.enabled || !this.initialized) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(100, this.audioContext.currentTime + 0.3);
    oscillator.type = 'sawtooth';

    gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + 0.3);
  }

  // Background music loop
  playBackgroundMusic() {
    if (!this.enabled || !this.initialized || this.musicOscillator) return;

    this.musicOscillator = this.audioContext.createOscillator();
    this.musicGain = this.audioContext.createGain();

    this.musicOscillator.connect(this.musicGain);
    this.musicGain.connect(this.audioContext.destination);

    this.musicOscillator.type = 'sine';
    this.musicOscillator.frequency.value = 220;
    this.musicGain.gain.value = 0.05;

    this.musicOscillator.start();
  }

  // Stop background music
  stopBackgroundMusic() {
    if (this.musicOscillator) {
      this.musicOscillator.stop();
      this.musicOscillator = null;
      this.musicGain = null;
    }
  }

  // Toggle sound on/off
  toggleSound() {
    this.enabled = !this.enabled;
    localStorage.setItem('soundEnabled', this.enabled);

    if (!this.enabled) {
      this.stopBackgroundMusic();
    }

    return this.enabled;
  }

  // Get sound state
  isEnabled() {
    return this.enabled;
  }
}

export default new AudioManager();

