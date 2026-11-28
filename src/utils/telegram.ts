import WebApp from '@twa-dev/sdk';

export function initTelegram() {
  try {
    if (WebApp.initData || WebApp.platform !== 'unknown') {
      WebApp.ready();
      WebApp.expand();
      WebApp.setHeaderColor('#0b0d12');
      WebApp.setBackgroundColor('#0b0d12');
    }
  } catch {
    // The app remains usable in a regular browser.
  }
}

export function haptic(kind: 'success' | 'error', enabled: boolean) {
  if (!enabled) return;
  try {
    WebApp.HapticFeedback.notificationOccurred(kind);
  } catch {
    // Haptics are optional outside Telegram.
  }
}

export function soundFeedback(kind: 'success' | 'error', enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const context = new window.AudioContext();
    const volume = context.createGain();
    // 0.07 is twice the previous 0.035 gain; incorrect answers use a distinct two-tone sound.
    volume.gain.setValueAtTime(0.07, context.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, context.currentTime + (kind === 'success' ? 0.14 : 0.22));
    volume.connect(context.destination);
    const playTone = (frequency: number, start: number, duration: number, type: OscillatorType) => {
      const oscillator = context.createOscillator();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, start);
      oscillator.connect(volume);
      oscillator.start(start);
      oscillator.stop(start + duration);
    };
    if (kind === 'success') playTone(740, context.currentTime, 0.14, 'sine');
    else {
      playTone(220, context.currentTime, 0.1, 'triangle');
      playTone(165, context.currentTime + 0.11, 0.11, 'triangle');
    }
    window.setTimeout(() => { void context.close(); }, kind === 'success' ? 190 : 270);
  } catch {
    // Sound output is optional when the browser blocks audio.
  }
}

export function telegramUser() {
  try {
    const user = WebApp.initDataUnsafe?.user;
    return user ? { name: [user.first_name, user.last_name].filter(Boolean).join(' '), photo: user.photo_url } : null;
  } catch {
    return null;
  }
}
