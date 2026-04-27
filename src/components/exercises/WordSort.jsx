import { useState, useEffect } from 'react';
import { shuffle } from '../../utils/shuffle';
import Button from '../ui/Button';

export default function WordSort({ exercise, onResult }) {
  const [bank, setBank] = useState([]);
  const [sentence, setSentence] = useState([]);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(null);

  useEffect(() => {
    const words = (exercise.sentenceWords || []);
    setBank(shuffle(words.map((w, i) => ({ text: w, id: `${i}-${w}` }))));
    setSentence([]);
    setAnswered(false);
    setCorrect(null);
  }, [exercise]);

  function moveToSentence(item) {
    if (answered) return;
    setBank(b => b.filter(x => x.id !== item.id));
    setSentence(s => [...s, item]);
  }

  function moveToBank(item) {
    if (answered) return;
    setSentence(s => s.filter(x => x.id !== item.id));
    setBank(b => [...b, item]);
  }

  function checkAnswer() {
    const correctOrder = exercise.sentenceWords || [];
    const isCorrect = sentence.map(x => x.text).join(' ') === correctOrder.join(' ');
    setCorrect(isCorrect);
    setAnswered(true);
    setTimeout(() => onResult({ correct: isCorrect, xp: isCorrect ? 20 : 0, loseHeart: !isCorrect }), 900);
  }

  const chipStyle = (bg = '#fff', border = '2px solid #DDD', color = 'var(--text)') => ({
    padding: '8px 14px',
    background: bg,
    border,
    borderRadius: 10,
    fontWeight: 800,
    fontSize: 16,
    color,
    cursor: answered ? 'default' : 'pointer',
    fontFamily: 'inherit',
    transition: 'all .15s',
    whiteSpace: 'nowrap',
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--gray-dk)', textAlign: 'center' }}>
        {exercise.hint || 'Put the words in the right order!'}
      </div>

      {/* Drop zone */}
      <div style={{
        minHeight: 64,
        background: '#fff',
        borderRadius: 16,
        border: `2px dashed ${answered ? (correct ? 'var(--green)' : 'var(--red)') : 'var(--blue)'}`,
        padding: '12px 16px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
        alignItems: 'center',
        boxShadow: '0 4px 0 #DDD',
        animation: answered && !correct ? 'shake .4s ease' : 'none',
      }}>
        {sentence.length === 0 && (
          <span style={{ color: 'var(--gray)', fontSize: 14, fontStyle: 'italic' }}>Tap words below to build your sentence</span>
        )}
        {sentence.map(item => (
          <button key={item.id} onClick={() => moveToBank(item)} style={chipStyle('#EDF5FF', '2px solid var(--blue)', 'var(--blue-dk)')}>
            {item.text}
          </button>
        ))}
        {answered && (
          <span style={{ marginLeft: 'auto', fontSize: 20 }}>{correct ? '✅' : '❌'}</span>
        )}
      </div>

      {/* Word bank */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', minHeight: 48 }}>
        {bank.map(item => (
          <button key={item.id} onClick={() => moveToSentence(item)} style={chipStyle()}>
            {item.text}
          </button>
        ))}
      </div>

      {answered && correct === false && (
        <div style={{ textAlign: 'center', fontSize: 15, color: 'var(--green-dk)', fontWeight: 800 }}>
          ✅ Correct: {(exercise.sentenceWords || []).join(' ')}
        </div>
      )}

      {!answered && sentence.length > 0 && (
        <Button onClick={checkAnswer} fullWidth>
          Check Answer ✓
        </Button>
      )}
    </div>
  );
}
