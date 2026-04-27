export default function Badge({ badge, unlocked = false }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 4,
      padding: '12px 8px',
      background: unlocked ? '#FFF9E0' : '#F0F0F0',
      borderRadius: 'var(--radius-sm)',
      border: unlocked ? '2px solid var(--yellow)' : '2px solid #DDD',
      filter: unlocked ? 'none' : 'grayscale(1) opacity(.5)',
      minWidth: 80,
      transition: 'all .3s',
    }}>
      <span style={{ fontSize: 32, animation: unlocked ? 'bounce 1.5s infinite' : 'none' }}>{badge.emoji}</span>
      <span style={{ fontSize: 11, fontWeight: 800, textAlign: 'center', color: unlocked ? 'var(--text)' : 'var(--gray)' }}>
        {badge.name}
      </span>
    </div>
  );
}
