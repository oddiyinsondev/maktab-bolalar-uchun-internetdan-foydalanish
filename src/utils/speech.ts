export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech cancellation errors
  }
}

export function speakText(
  text: string,
  enabled: boolean,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (!enabled || !isSpeechSupported()) {
    onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const uzVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('uz')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('tr')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));

    if (uzVoice) {
      utterance.voice = uzVoice;
      utterance.lang = uzVoice.lang;
    } else {
      utterance.lang = 'uz-UZ';
    }

    utterance.rate = 0.96;
    utterance.pitch = 1.12;

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
  } catch {
    onEnd?.();
  }
}
