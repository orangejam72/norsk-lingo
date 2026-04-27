import { useState, useEffect } from 'react';
import { wordMap } from '../../data/words';
import { shuffle } from '../../utils/shuffle';
import { useAudio } from '../../hooks/useAudio';
import { useGame } from '../../context/GameContext';

export default function FillInBlank({ exercise, onResult }) {
  const { state } = useGame();
  const { speak } = useAudio(state.settings.audioEnabled);
  const answer = wordMap[exercise.answerWordId];
  const choices = shuffle((exercise.choices || []).map(id => wordMap[id]).filter(Boolean));
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    setSelected(null);
    setAnswered(false);
  }, [exercise]);

  function handleSelect(word) {
    if (answered) return;
    setSelected(word);
    const correct = word.id === answer.id;
    setAnswered(true);

    if (correct) {
      speak(answer.ttsText);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }

    setTimeout(() => onResult({ correct, xp: correct ? 12 : 0, loseHeart: !correct }), 900);
  }

  // Split sentence at ___ to show blank
  const parts = (exercise.sentence || '___').split('___');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Sentence */}
      <div style={{
        background: '#fff',
        borderRadius: 20,
        padding: 24,
        boxShadow: '0 4px 0 #DDD',
        animation: shake ? 'shake .4s ease' : 'none',
      }}>
        <div style={{ fontSize: 14, color: 'var(--gray)', marginBottom: 12, fontWeight: 700 }}>
          Fill in the blank:
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.6, textAlign: 'center' }}>
          {parts[0]}
          <span style={{
            display: 'inline-block',
            minWidth: 80,
            borderBottom: `3px solid ${answered ? (selected?.id === answer.id ? 'var(--green)' : 'var(--red)') : 'var(--blue)'}`,
            padding: '0 8px',
            color: answered ? (selected?.id === answer.id ? 'var(--green-dk)' : 'var(--red)') : 'var(--blue)',
            textAlign: 'center',
            margin: '0 4px',
          }}>
            {selected ? (exercise.direction === 'en_to_no' ? selected.norwegian : selected.norwegian) : '  '}
          </span>
          {parts[1] || ''}
        </div>
        {answered && selected?.id !== answer.id && (
          <div style={{ marginTop: 12, fontSize: 14, color: 'var(--green-dk)', textAlign: 'center', fontWeight: 800 }}>
            ✅ Correct answer: {answer.norwegian}
          </div>
        )}
      </div>

      {/* Choices */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {choices.map(w => {
          const isSelected = selected?.id === w.id;
          const isCorrect = w.id === answer.id;
          let bg = '#fff', border = '2px solid #DDD', color = 'var(--text)';
          if (answered && isSelected && isCorrect)  { bg = '#E6FFD9'; border = '2px solid var(--green)'; color = 'var(--green-dk)'; }
          if (answered && isSelected && !isCorrect) { bg = '#FFE5E5'; border = '2px solid var(--red)';   color = 'var(--red)'; }
          if (answered && !isSelected && isCorrect) { bg = '#E6FFD9'; border = '2px solid var(--green)'; color = 'var(--green-dk)'; }

          return (
            <button
              key={w.id}
              onClick={() => handleSelect(w)}
              style={{
                minHeight: 64,
                borderRadius: 14,
                background: bg,
                border,
                color,
                fontSize: 16,
                fontWeight: 800,
                fontFamily: 'inherit',
                cursor: answered ? 'default' : 'pointer',
                padding: '10px 8px',
                transition: 'all .2s',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <span style={{ fontSize: 22 }}>{w.imageEmoji}</span>
              {w.norwegian}
            </button>
          );
        })}
      </div>
    </div>
  );
}
