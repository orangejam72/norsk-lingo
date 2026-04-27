import { useState } from 'react';
import { useGame } from '../context/GameContext';
import Button from '../components/ui/Button';

const AVATARS = ['🦊', '🐼', '🦁', '🐸', '🦋', '🐧', '🦄', '🐙'];

export default function OnboardingPage() {
  const { dispatch } = useGame();
  const [name, setName] = useState('');
  const [avatarIndex, setAvatarIndex] = useState(0);

  function handleStart() {
    if (!name.trim()) return;
    dispatch({ type: 'SET_PROFILE', profile: { name: name.trim(), avatarIndex } });
  }

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      background: 'linear-gradient(160deg, #58CC02 0%, #1CB0F6 100%)',
      gap: 24,
    }}>
      <div style={{ textAlign: 'center', color: '#fff' }}>
        <div style={{ fontSize: 72, animation: 'bounce 1.5s infinite' }}>🇳🇴</div>
        <div style={{ fontSize: 36, fontWeight: 900, marginTop: 8 }}>Norsk Lingo</div>
        <div style={{ fontSize: 18, opacity: .9, marginTop: 4 }}>Learn Norwegian the fun way!</div>
      </div>

      <div style={{
        background: '#fff',
        borderRadius: 24,
        padding: 28,
        width: '100%',
        maxWidth: 360,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        boxShadow: '0 20px 60px rgba(0,0,0,.2)',
      }}>
        <div>
          <div style={{ fontWeight: 800, marginBottom: 8 }}>What's your name?</div>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleStart()}
            placeholder="Type your name..."
            maxLength={20}
            style={{
              width: '100%',
              padding: '14px 16px',
              borderRadius: 12,
              border: '2px solid #DDD',
              fontSize: 18,
              fontFamily: 'inherit',
              fontWeight: 700,
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <div>
          <div style={{ fontWeight: 800, marginBottom: 8 }}>Pick your avatar:</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {AVATARS.map((a, i) => (
              <button
                key={i}
                onClick={() => setAvatarIndex(i)}
                style={{
                  fontSize: 36,
                  padding: 8,
                  borderRadius: 14,
                  border: avatarIndex === i ? '3px solid var(--green)' : '3px solid #EEE',
                  background: avatarIndex === i ? '#E6FFD9' : '#F7F7F7',
                  cursor: 'pointer',
                  transition: 'all .15s',
                }}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <Button onClick={handleStart} disabled={!name.trim()} fullWidth>
          Start Learning! 🚀
        </Button>
      </div>
    </div>
  );
}
