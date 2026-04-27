import { useState, useEffect, useRef } from 'react';

export function useAudio(audioEnabled = true) {
  const [norwegianVoice, setNorwegianVoice] = useState(null);
  const [voiceReady, setVoiceReady] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const utteranceRef = useRef(null);

  useEffect(() => {
    function loadVoices() {
      const voices = window.speechSynthesis.getVoices();
      const voice =
        voices.find(v => v.lang === 'nb-NO') ||
        voices.find(v => v.lang.startsWith('nb') || v.lang.startsWith('no')) ||
        null;
      setNorwegianVoice(voice);
      setVoiceReady(true);
    }

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
  }, []);

  function speak(text) {
    if (!audioEnabled || !voiceReady) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'nb-NO';
    utterance.rate = 0.75;
    utterance.pitch = 1.1;
    utterance.volume = 1.0;
    if (norwegianVoice) utterance.voice = norwegianVoice;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }

  return { speak, speaking, hasNorwegianVoice: !!norwegianVoice, voiceReady };
}
