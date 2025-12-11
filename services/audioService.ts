class AudioService {
  private audioContext: AudioContext | null = null;
  private gainNode: GainNode | null = null;

  private init() {
    if (!this.audioContext) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.audioContext = new AudioContextClass();
      this.gainNode = this.audioContext.createGain();
      // Keep master gain high
      this.gainNode.gain.value = 1.0;
      this.gainNode.connect(this.audioContext.destination);
    }
  }

  // Call this on the very first touch of the app to unlock Android Audio
  public async resumeContext() {
    this.init();
    if (this.audioContext?.state === 'suspended') {
      try {
        await this.audioContext.resume();
      } catch (e) {
        console.error("Audio resume failed", e);
      }
    }
  }

  public playBeep() {
    this.init();
    // Ensure we try to resume if it suspended in background
    if (this.audioContext?.state === 'suspended') {
      this.audioContext.resume();
    }

    if (!this.audioContext || !this.gainNode) return;

    const oscillator = this.audioContext.createOscillator();
    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
    
    const beepGain = this.audioContext.createGain();
    beepGain.connect(this.gainNode);
    
    beepGain.gain.setValueAtTime(0.5, this.audioContext.currentTime);
    beepGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);

    oscillator.connect(beepGain);
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.3);
  }

  // Define 10 distinct horn presets
  private getHornConfig(index: number) {
    const configs = [
      { baseFreq: 160, type: 'sawtooth', detune: 15, name: 'Standard Arena' },
      { baseFreq: 100, type: 'sawtooth', detune: 25, name: 'Deep NBA' },
      { baseFreq: 250, type: 'square', detune: 10, name: 'High FIBA' },
      { baseFreq: 80, type: 'sawtooth', detune: 30, name: 'Truck Horn' },
      { baseFreq: 400, type: 'triangle', detune: 50, name: 'Old School' },
      { baseFreq: 140, type: 'square', detune: 5, name: 'Sharp Buzz' },
      { baseFreq: 60, type: 'sawtooth', detune: 10, name: 'Sub Bass' },
      { baseFreq: 300, type: 'sawtooth', detune: 100, name: 'Distorted' },
      { baseFreq: 200, type: 'sine', detune: 20, name: 'Soft Alert' },
      { baseFreq: 120, type: 'square', detune: 40, name: 'Retro Game' },
    ];
    return configs[index] || configs[0];
  }

  public playHorn(presetIndex: number = 0) {
    this.init();
     // Ensure we try to resume if it suspended in background
     if (this.audioContext?.state === 'suspended') {
      this.audioContext.resume();
    }
    
    if (!this.audioContext || !this.gainNode) return;

    const t = this.audioContext.currentTime;
    const duration = 1.5; 
    const config = this.getHornConfig(presetIndex);
    const waveType = config.type as OscillatorType;

    // Master volume for the horn envelope
    const hornMasterGain = this.audioContext.createGain();
    hornMasterGain.connect(this.gainNode);
    
    // Envelope
    hornMasterGain.gain.setValueAtTime(0, t);
    hornMasterGain.gain.linearRampToValueAtTime(1.0, t + 0.05); 
    hornMasterGain.gain.setValueAtTime(1.0, t + duration);
    hornMasterGain.gain.exponentialRampToValueAtTime(0.001, t + duration + 0.4);

    const baseFreq = config.baseFreq;
    
    const createOsc = (freq: number, detune: number, vol: number) => {
      if (!this.audioContext) return;
      const osc = this.audioContext.createOscillator();
      const oscGain = this.audioContext.createGain();
      
      osc.type = waveType;
      osc.frequency.setValueAtTime(freq, t);
      osc.detune.setValueAtTime(detune, t);
      
      oscGain.gain.value = vol;
      
      osc.connect(oscGain);
      oscGain.connect(hornMasterGain);
      
      osc.start(t);
      osc.stop(t + duration + 0.5);
    };

    // Layer sounds based on config
    createOsc(baseFreq, 0, 0.6); // Main
    createOsc(baseFreq, -config.detune, 0.5); // Flat
    createOsc(baseFreq, config.detune, 0.5); // Sharp
    
    // Add an octave up for texture
    createOsc(baseFreq * 2, 5, 0.2); 
  }

  public vibrate() {
    // Navigator vibrate often requires user interaction first on some Android versions
    if (navigator.vibrate) {
      navigator.vibrate(500); 
    }
  }
}

export const audioService = new AudioService();