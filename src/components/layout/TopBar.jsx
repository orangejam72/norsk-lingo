import { useGame } from '../../context/GameContext';
import Heart from '../ui/Heart';
import XPCounter from '../ui/XPCounter';
import StreakFlame from '../ui/StreakFlame';
import ProgressBar from '../ui/ProgressBar';

export default function TopBar({ onBack, lessonProgress = null, lessonTotal = null }) {
  const { state } = useGame();
  const { xp, hearts, streak, settings } = state;

  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: '#fff',
      padding: '10px 16px',
      borderBottom: '2px solid #EEE',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        {onBack ? (
          <button
            onClick={onBack}
            style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', padding: '4px 8px', borderRadius: 8 }}
          >
            ←
          </button>
        ) : (
          <span style={{ fontSize: 22, fontWeight: 900, color: 'var(--green)' }}>🇳🇴 Norsk Lingo</span>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <StreakFlame count={streak.count} />
          <XPCounter xp={xp} />
          {!settings.infiniteHearts && (
            <div style={{ display: 'flex', gap: 2 }}>
              {Array.from({ length: 5 }, (_, i) => (
                <Heart key={i} filled={i < hearts} size={22} />
              ))}
            </div>
          )}
          {settings.infiniteHearts && <span style={{ fontSize: 20 }}>♾️</span>}
        </div>
      </div>

      {lessonProgress !== null && lessonTotal !== null && (
        <ProgressBar value={lessonProgress} max={lessonTotal} height={10} />
      )}
    </div>
  );
}
