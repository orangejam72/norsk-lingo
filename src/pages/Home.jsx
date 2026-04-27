import { useGame } from '../context/GameContext';
import { categories } from '../data/categories';
import { lessons } from '../data/lessons';
import TopBar from '../components/layout/TopBar';
import ProgressBar from '../components/ui/ProgressBar';
import { levelNames } from '../utils/norwegianUtils';

export default function Home({ onSelectCategory }) {
  const { state } = useGame();
  const { lessonProgress, level, xp, streak } = state;

  function categoryProgress(catId) {
    const catLessons = lessons.filter(l => l.category === catId);
    const done = catLessons.filter(l => lessonProgress[l.id]?.completed).length;
    return { done, total: catLessons.length };
  }

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--gray-lt)' }}>
      <TopBar />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '16px 16px 100px' }}>
        {/* Level Banner */}
        <div style={{
          background: 'linear-gradient(135deg, var(--green), var(--blue))',
          borderRadius: 20,
          padding: '20px 24px',
          color: '#fff',
          marginBottom: 20,
          boxShadow: '0 6px 0 rgba(0,0,0,.15)',
        }}>
          <div style={{ fontSize: 14, fontWeight: 700, opacity: .9 }}>
            {streak.count > 0 ? `🔥 ${streak.count} day streak!` : 'Start your streak today!'}
          </div>
          <div style={{ fontSize: 24, fontWeight: 900, marginTop: 4 }}>
            Level {level} — {levelNames[level]?.no}
          </div>
          <div style={{ fontSize: 14, opacity: .9, marginTop: 2 }}>
            ⭐ {xp} XP total
          </div>
        </div>

        {/* Category grid */}
        <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>Choose a topic:</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {categories.map(cat => {
            const { done, total } = categoryProgress(cat.id);
            const allDone = done === total && total > 0;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                style={{
                  background: allDone ? cat.color : '#fff',
                  borderRadius: 20,
                  padding: '16px 14px',
                  border: `3px solid ${cat.color}`,
                  cursor: 'pointer',
                  textAlign: 'left',
                  boxShadow: `0 4px 0 ${cat.color}66`,
                  transition: 'transform .1s, box-shadow .1s',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
                onMouseDown={e => (e.currentTarget.style.transform = 'translateY(3px)')}
                onMouseUp={e => (e.currentTarget.style.transform = '')}
              >
                <div style={{ fontSize: 36 }}>{cat.emoji}</div>
                <div>
                  <div style={{ fontWeight: 900, fontSize: 15, color: allDone ? '#fff' : 'var(--text)' }}>
                    {cat.norwegianName}
                  </div>
                  <div style={{ fontSize: 12, color: allDone ? 'rgba(255,255,255,.8)' : 'var(--gray)', fontWeight: 600 }}>
                    {cat.name}
                  </div>
                </div>
                <ProgressBar
                  value={done}
                  max={total}
                  color={allDone ? 'rgba(255,255,255,.6)' : cat.color}
                  height={8}
                />
                <div style={{ fontSize: 11, color: allDone ? 'rgba(255,255,255,.9)' : 'var(--gray)', fontWeight: 700 }}>
                  {done}/{total} lessons {allDone ? '✅' : ''}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
