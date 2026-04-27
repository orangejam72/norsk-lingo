const tabs = [
  { id: 'home',    label: 'Learn',   emoji: '📖' },
  { id: 'profile', label: 'Profile', emoji: '👤' },
  { id: 'settings',label: 'Settings',emoji: '⚙️' },
];

export default function BottomNav({ active, onNavigate }) {
  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 200,
      background: '#fff',
      borderTop: '2px solid #EEE',
      display: 'flex',
      maxWidth: 480,
      margin: '0 auto',
      left: '50%',
      transform: 'translateX(-50%)',
    }}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onNavigate(tab.id)}
          style={{
            flex: 1,
            padding: '8px 0 12px',
            background: 'none',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            color: active === tab.id ? 'var(--green)' : 'var(--gray)',
            fontWeight: active === tab.id ? 800 : 600,
            fontSize: 11,
            cursor: 'pointer',
            transition: 'color .2s',
            borderTop: active === tab.id ? '3px solid var(--green)' : '3px solid transparent',
          }}
        >
          <span style={{ fontSize: 22 }}>{tab.emoji}</span>
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
