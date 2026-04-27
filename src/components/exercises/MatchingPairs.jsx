import { useState, useEffect } from 'react';
import { wordMap } from '../../data/words';
import { shuffle } from '../../utils/shuffle';
import { useAudio } from '../../hooks/useAudio';
import { useGame } from '../../context/GameContext';

export default function MatchingPairs({ exercise, onResult }) {
  const { state } = useGame();
  const { speak } = useAudio(state.settings.audioEnabled);
  const wordObjs = (exercise.wordIds || []).map(id => wordMap[id]).filter(Boolean);

  const [leftItems] = useState(() => shuffle(wordObjs));
  const [rightItems] = useState(() => shuffle(wordObjs));
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [selectedRight, setSelectedRight] = useState(null);
  const [matched, setMatched] = useState(new Set());
  const [wrongPair, setWrongPair] = useState(null);
  const [done, setDone] = useState(false);
  const [totalXP, setTotalXP] = useState(0);

  useEffect(() => {
    if (selectedLeft && selectedRight) {
      const correct = selectedLeft.id === selectedRight.id;
      if (correct) {
        const newMatched = new Set([...matched, selectedLeft.id]);
        setMatched(newMatched);
        setTotalXP(x => x + 8);
        setSelectedLeft(null);
        setSelectedRight(null);

        if (newMatched.size === wordObjs.length) {
          const bonus = newMatched.size === wordObjs.length ? 15 : 0;
          setTimeout(() => {
            setDone(true);
            onResult({ correct: true, xp: totalXP + 8 + bonus, loseHeart: false });
          }, 600);
        }
      } else {
        setWrongPair({ left: selectedLeft.id, right: selectedRight.id });
        setTimeout(() => {
          setSelectedLeft(null);
          setSelectedRight(null);
          setWrongPair(null);
        }, 700);
      }
    }
  }, [selectedLeft, selectedRight]);

  function tileStyle(isSelected, isMatched, isWrong) {
    let bg = '#fff', border = '2px solid #DDD', color = 'var(--text)';
    if (isMatched) { bg = '#E6FFD9'; border = '2px solid var(--green)'; color = 'var(--green-dk)'; }
    else if (isSelected && !isWrong) { bg = '#EDF5FF'; border = '2px solid var(--blue)'; color = 'var(--blue-dk)'; }
    else if (isWrong)  { bg = '#FFE5E5'; border = '2px solid var(--red)'; color = 'var(--red)'; }
    return {
      minHeight: 64,
      borderRadius: 14,
      background: bg,
      border,
      color,
      fontSize: 14,
      fontWeight: 800,
      fontFamily: 'inherit',
      cursor: isMatched ? 'default' : 'pointer',
      padding: '8px 6px',
      transition: 'all .2s',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      textAlign: 'center',
    };
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontSize: 18, fontWeight: 800, textAlign: 'center', color: 'var(--gray-dk)' }}>
        Match the pairs! 🔗
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--gray)', textAlign: 'center', marginBottom: 4 }}>NORWEGIAN</div>
          {leftItems.map(w => {
            const isSel = selectedLeft?.id === w.id;
            const isMat = matched.has(w.id);
            const isWrong = wrongPair?.left === w.id;
            return (
              <button
                key={w.id}
                style={tileStyle(isSel, isMat, isWrong)}
                onClick={() => {
                  if (isMat) return;
                  speak(w.ttsText);
                  setSelectedLeft(w);
                }}
              >
                <span style={{ fontSize: 24 }}>{w.imageEmoji}</span>
                {w.norwegian}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--gray)', textAlign: 'center', marginBottom: 4 }}>ENGLISH</div>
          {rightItems.map(w => {
            const isSel = selectedRight?.id === w.id;
            const isMat = matched.has(w.id);
            const isWrong = wrongPair?.right === w.id;
            return (
              <button
                key={w.id}
                style={tileStyle(isSel, isMat, isWrong)}
                onClick={() => {
                  if (isMat) return;
                  setSelectedRight(w);
                }}
              >
                <span style={{ fontSize: 24 }}>{w.imageEmoji}</span>
                {w.english}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
