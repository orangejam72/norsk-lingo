import { useEffect, useState } from 'react';

const COLORS = ['#FF6B6B','#FFC800','#58CC02','#1CB0F6','#CE82FF','#FF9600','#FF6B81','#48DBFB'];

export default function CelebrationBurst({ onDone }) {
  const [particles] = useState(() =>
    Array.from({ length: 24 }, (_, i) => ({
      id: i,
      color: COLORS[i % COLORS.length],
      left: `${Math.random() * 100}%`,
      size: 8 + Math.random() * 12,
      delay: Math.random() * .6,
      duration: 1.5 + Math.random() * 1,
    }))
  );

  useEffect(() => {
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 999, overflow: 'hidden' }}>
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            top: -20,
            left: p.left,
            width: p.size,
            height: p.size,
            borderRadius: Math.random() > .5 ? '50%' : 2,
            background: p.color,
            animation: `confetti-fall ${p.duration}s ${p.delay}s ease-in forwards`,
          }}
        />
      ))}
    </div>
  );
}
