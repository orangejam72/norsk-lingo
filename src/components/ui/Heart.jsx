export default function Heart({ filled = true, size = 28 }) {
  return (
    <span style={{ fontSize: size, lineHeight: 1, filter: filled ? 'none' : 'grayscale(1) opacity(.35)' }}>
      ❤️
    </span>
  );
}
