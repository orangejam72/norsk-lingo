import { useGame } from '../context/GameContext';
import { lessons } from '../data/lessons';
import { categories, categoryMap } from '../data/categories';
import TopBar from '../components/layout/TopBar';
import Button from '../components/ui/Button';

const levelColor = { beginner: 'var(--green)', intermediate: 'var(--blue)', advanced: 'var(--purple)' };
const levelLabel = { beginner: '⭐ Beginner', intermediate: '⭐⭐ Intermediate', advanced: '⭐⭐⭐ Advanced' };

export default function CategoryMap({ categoryId, onBack, onStartLesson }) {
  const { state } = useGame();
  const { lessonProgress } = state;
  const cat = categoryMap[categoryId];
  const catLessons = lessons
    .filter(l => l.category === categoryId)
    .sort((a, b) => a.order - b.order);

  function isUnlocked(index) {
    if (index === 0) return true;
    return lessonProgress[catLessons[index - 1]?.id]?.completed === true;
  }

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--gray-lt)' }}>
      <TopBar onBack={onBack} />

      <div style={{ maxWidth: 480, margin: '0 auto', padding: '16px 16px 100px' }}>
        {/* Category header */}
        <div style={{
          background: cat?.color || 'var(--green)',
          borderRadius: 20,
          padding: '20px 24px',
          color: '#fff',
          marginBottom: 24,
          textAlign: 'center',
          boxShadow: `0 6px 0 ${cat?.color || 'var(--green)'}99`,
        }}>
          <div style={{ fontSize: 52 }}>{cat?.emoji}</div>
          <div style={{ fontSize: 26, fontWeight: 900 }}>{cat?.norwegianName}</div>
          <div style={{ fontSize: 16, opacity: .9 }}>{cat?.name}</div>
        </div>

        {/* Lesson path */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {catLessons.map((lesson, i) => {
            const progress = lessonProgress[lesson.id] || {};
            const unlocked = isUnlocked(i);
            const stars = progress.stars || 0;
            const color = levelColor[lesson.level] || 'var(--green)';

            return (
              <div key={lesson.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                {/* Connector line */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
                  {i > 0 && <div style={{ width: 3, height: 20, background: '#DDD' }} />}
                  <div style={{
                    width: 52,
                    height: 52,
                    borderRadius: '50%',
                    background: progress.completed ? color : unlocked ? '#fff' : '#EEE',
                    border: `3px solid ${progress.completed ? color : unlocked ? color : '#CCC'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                    boxShadow: unlocked && !progress.completed ? `0 0 0 4px ${color}33` : 'none',
                    animation: unlocked && !progress.completed ? 'pulse-green 2s infinite' : 'none',
                    flexShrink: 0,
                  }}>
                    {progress.completed ? '⭐' : unlocked ? '▶️' : '🔒'}
                  </div>
                </div>

                {/* Card */}
                <button
                  onClick={() => unlocked && onStartLesson(lesson.id)}
                  style={{
                    flex: 1,
                    background: '#fff',
                    borderRadius: 16,
                    padding: '14px 16px',
                    border: `2px solid ${unlocked ? color : '#DDD'}`,
                    cursor: unlocked ? 'pointer' : 'not-allowed',
                    opacity: unlocked ? 1 : .6,
                    textAlign: 'left',
                    boxShadow: unlocked ? `0 3px 0 ${color}55` : 'none',
                    fontFamily: 'inherit',
                  }}
                >
                  <div style={{ fontWeight: 900, fontSize: 16, color: 'var(--text)' }}>{lesson.titleNorwegian}</div>
                  <div style={{ fontSize: 13, color: 'var(--gray)', marginTop: 2 }}>{lesson.title}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, alignItems: 'center' }}>
                    <span style={{ fontSize: 11, color, fontWeight: 800 }}>{levelLabel[lesson.level]}</span>
                    <span style={{ fontSize: 11, color: 'var(--yellow)', fontWeight: 800 }}>
                      {'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)} +{lesson.xpReward} XP
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
