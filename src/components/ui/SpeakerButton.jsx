export default function SpeakerButton({ onSpeak, speaking = false, size = 44 }) {
  return (
    <button
      onClick={onSpeak}
      title="Listen"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'var(--blue)',
        color: '#fff',
        fontSize: size * .45,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: 'none',
        cursor: 'pointer',
        boxShadow: '0 3px 0 var(--blue-dk)',
        animation: speaking ? 'speaker-pulse 1s infinite' : 'none',
        transition: 'transform .1s',
      }}
      onMouseDown={e => (e.currentTarget.style.transform = 'translateY(3px)')}
      onMouseUp={e => (e.currentTarget.style.transform = '')}
    >
      🔊
    </button>
  );
}
