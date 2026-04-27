import { useState, useEffect } from 'react';
import { wordMap } from '../../data/words';
import SpeakerButton from '../ui/SpeakerButton';
import Button from '../ui/Button';
import { useAudio } from '../../hooks/useAudio';
import { useGame } from '../../context/GameContext';

export default function Flashcard({ exercise, onResult }) {
  const { state } = useGame();
  const { speak, speaking } = useAudio(state.settings.audioEnabled);
  const word = wordMap[exercise.wordId];
  const [flipped, setFlipped] = useState(false);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    setFlipped(false);
    setAnswered(false);
    // auto-play on show
    const t = setTimeout(() => speak(word.ttsText), 400);
    return () => clearTimeout(t);
  }, [exercise.wordId]);

  function handleKnew() {
    setAnswered(true);
    onResult({ correct: true, xp: 5, loseHeart: false });
  }

  function handleDidntKnow() {
    setAnswered(true);
    onResult({ correct: false, xp: 0, loseHeart: false });
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
      <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--gray-dk)', textTransform: 'uppercase', letterSpacing: 1 }}>
        Tap to flip the card
      </div>

      {/* Card */}
      <div
        onClick={() => !answered && setFlipped(f => !f)}
        style={{
          width: '100%',
          minHeight: 220,
          borderRadius: 24,
          background: flipped ? '#EDF5FF' : '#fff',
          boxShadow: '0 6px 0 #DDD',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          padding: 32,
          cursor: 'pointer',
          transition: 'background .3s',
          animation: flipped ? 'pop-in .2s ease' : 'none',
        }}
      >
        {!flipped ? (
          <>
            <div style={{ fontSize: 80 }}>{word.imageEmoji}</div>
            <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--text)' }}>{word.norwegian}</div>
            {word.article && (
              <div style={{ fontSize: 16, color: 'var(--gray)', fontStyle: 'italic' }}>
                ({word.article} {word.norwegian})
              </div>
            )}
            <SpeakerButton onSpeak={() => speak(word.ttsText)} speaking={speaking} />
          </>
        ) : (
          <>
            <div style={{ fontSize: 80 }}>{word.imageEmoji}</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--blue)' }}>{word.english}</div>
            <div style={{ fontSize: 14, color: 'var(--gray)', fontStyle: 'italic' }}>
              Sounds like: "{word.phoneticHint}"
            </div>
            <SpeakerButton onSpeak={() => speak(word.ttsText)} speaking={speaking} />
          </>
        )}
      </div>

      {flipped && !answered && (
        <div style={{ display: 'flex', gap: 12, width: '100%' }}>
          <Button variant="danger" onClick={handleDidntKnow} fullWidth>
            😅 Didn't know
          </Button>
          <Button variant="primary" onClick={handleKnew} fullWidth>
            ✅ I knew it!
          </Button>
        </div>
      )}

      {answered && (
        <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--green)' }}>Continuing...</div>
      )}
    </div>
  );
}
