import { useEffect, useState } from 'react';
import { levelNames } from '../../utils/norwegianUtils';
import { useGame } from '../../context/GameContext';

export default function LevelUpBanner({ onDone }) {
  const { state, dispatch } = useGame();
  const [sliding, setSliding] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setSliding(true), 2500);
    const t2 = setTimeout(() => { dispatch({ type: 'CLEAR_LEVEL_UP' }); onDone?.(); }, 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 998,
      background: 'linear-gradient(135deg, var(--yellow), var(--orange))',
      color: '#fff',
      padding: '16px 24px',
      textAlign: 'center',
      animation: sliding ? 'slide-up .4s ease forwards' : 'slide-down .4s ease',
      boxShadow: '0 4px 20px rgba(0,0,0,.2)',
    }}>
      <div style={{ fontSize: 28 }}>🎉 LEVEL UP!</div>
      <div style={{ fontSize: 18, fontWeight: 800 }}>
        Du er nå en {levelNames[state.level]?.no}!
      </div>
    </div>
  );
}
