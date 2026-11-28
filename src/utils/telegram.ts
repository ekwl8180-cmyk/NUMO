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

export function soundFeedback(kind: 'success' | 'error', enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const context = new window.AudioContext();
    const volume = context.createGain();
    // Five times louder than the previous version, with separate envelopes for each tone.
    volume.gain.setValueAtTime(0.35, context.currentTime);
    volume.connect(context.destination);
    const playTone = (frequency: number, start: number, duration: number, type: OscillatorType) => {
      const oscillator = context.createOscillator();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, start);
      const envelope = context.createGain();
      envelope.gain.setValueAtTime(0.9, start);
      envelope.gain.exponentialRampToValueAtTime(0.001, start + duration);
      oscillator.connect(envelope);
      envelope.connect(volume);
      oscillator.start(start);
      oscillator.stop(start + duration);
    };
    if (kind === 'success') playTone(880, context.currentTime, 0.18, 'sine');
    else {
      playTone(260, context.currentTime, 0.12, 'triangle');
      playTone(155, context.currentTime + 0.13, 0.16, 'triangle');
    }
    window.setTimeout(() => { void context.close(); }, kind === 'success' ? 230 : 340);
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
