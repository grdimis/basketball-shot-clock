export type TimerStatus = 'idle' | 'running' | 'paused' | 'expired';

export interface ShotClockState {
  remainingTime: number; // in milliseconds
  status: TimerStatus;
  initialTime: number; // The reset value (e.g., 24000, 14000)
}

export interface AppSettings {
  hornSoundIndex: number; // 0-9
  isBeepEnabled: boolean; // 5s countdown beep
}

export interface AudioConfig {
  beepFrequency: number;
  buzzerFrequency: number;
}