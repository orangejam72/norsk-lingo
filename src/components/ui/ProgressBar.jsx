export default function ProgressBar({ value, max, color = 'var(--green)', height = 14, style = {} }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div style={{ background: '#E5E5E5', borderRadius: 99, overflow: 'hidden', height, ...style }}>
      <div style={{
        width: `${pct}%`,
        height: '100%',
        background: color,
        borderRadius: 99,
        transition: 'width .4s ease',
      }} />
    </div>
  );
}
