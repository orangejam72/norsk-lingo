export default function StreakFlame({ count }) {
  return (
    <span style={{
      fontWeight: 800,
      fontSize: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      color: count > 0 ? 'var(--orange)' : 'var(--gray)',
    }}>
      🔥 {count}
    </span>
  );
}
