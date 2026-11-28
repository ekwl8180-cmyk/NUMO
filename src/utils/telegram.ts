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
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = kind === 'success' ? 740 : 250;
    volume.gain.setValueAtTime(0.035, context.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.11);
    oscillator.connect(volume);
    volume.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.11);
    oscillator.onended = () => { void context.close(); };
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
