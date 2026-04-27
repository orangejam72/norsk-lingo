import { useState, useEffect } from 'react';
import { wordMap } from '../../data/words';
import SpeakerButton from '../ui/SpeakerButton';
import { useAudio } from '../../hooks/useAudio';
import { useGame } from '../../context/GameContext';
import { shuffle } from '../../utils/shuffle';

export default function MultipleChoice({ exercise, onResult }) {
  const { state } = useGame();
  const { speak, speaking } = useAudio(state.settings.audioEnabled);
  const word = wordMap[exercise.wordId];
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    setSelected(null);
    setAnswered(false);
    const distractors = (exercise.distractorIds || []).map(id => wordMap[id]).filter(Boolean);
    setOptions(shuffle([word, ...distractors]));
    const t = setTimeout(() => speak(word.ttsText), 300);
    return () => clearTimeout(t);
  }, [exercise.wordId]);

  function handleSelect(opt) {
    if (answered) return;
    setSelected(opt.id);
    const correct = opt.id === word.id;
    setAnswered(true);

    if (!correct) {
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }

    setTimeout(() => onResult({ correct, xp: correct ? 10 : 0, loseHeart: !correct }), 900);
  }

  const isNoToEn = exercise.direction !== 'en_to_no';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Question */}
      <div style={{
        background: '#fff',
        borderRadius: 20,
        padding: 24,
        textAlign: 'center',
        boxShadow: '0 4px 0 #DDD',
        animation: shake ? 'shake .4s ease' : 'none',
      }}>
        <div style={{ fontSize: 64 }}>{word.imageEmoji}</div>
        {isNoToEn ? (
          <>
            <div style={{ fontSize: 28, fontWeight: 900, marginTop: 8 }}>{word.norwegian}</div>
            <div style={{ fontSize: 14, color: 'var(--gray)', marginTop: 4 }}>What does this mean?</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 24, fontWeight: 900, marginTop: 8 }}>{word.english}</div>
            <div style={{ fontSize: 14, color: 'var(--gray)', marginTop: 4 }}>How do you say this in Norwegian?</div>
          </>
        )}
        <div style={{ marginTop: 12 }}>
          <SpeakerButton onSpeak={() => speak(word.ttsText)} speaking={speaking} />
        </div>
      </div>

      {/* Choices */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {options.map(opt => {
          const isCorrect = opt.id === word.id;
          const isSelected = selected === opt.id;
          let bg = '#fff', border = '2px solid #DDD', color = 'var(--text)';
          if (answered && isSelected && isCorrect)  { bg = '#E6FFD9'; border = '2px solid var(--green)'; color = 'var(--green-dk)'; }
          if (answered && isSelected && !isCorrect) { bg = '#FFE5E5'; border = '2px solid var(--red)';   color = 'var(--red)'; }
          if (answered && !isSelected && isCorrect) { bg = '#E6FFD9'; border = '2px solid var(--green)'; color = 'var(--green-dk)'; }

          return (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt)}
              style={{
                minHeight: 72,
                borderRadius: 16,
                background: bg,
                border,
                color,
                fontSize: 17,
                fontWeight: 800,
                fontFamily: 'inherit',
                cursor: answered ? 'default' : 'pointer',
                padding: '12px 8px',
                transition: 'all .2s',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <span style={{ fontSize: 28 }}>{opt.imageEmoji}</span>
              {isNoToEn ? opt.english : opt.norwegian}
            </button>
          );
        })}
      </div>
    </div>
  );
}
