import { useState } from 'react';
import { useGame } from '../context/GameContext';
import TopBar from '../components/layout/TopBar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';

function Toggle({ label, subtitle, value, onChange }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #EEE' }}>
      <div>
        <div style={{ fontWeight: 800, fontSize: 15 }}>{label}</div>
        {subtitle && <div style={{ fontSize: 13, color: 'var(--gray-dk)', marginTop: 2 }}>{subtitle}</div>}
      </div>
      <button
        onClick={onChange}
        style={{
          width: 52,
          height: 30,
          borderRadius: 15,
          background: value ? 'var(--green)' : '#CCC',
          border: 'none',
          position: 'relative',
          cursor: 'pointer',
          transition: 'background .2s',
          flexShrink: 0,
        }}
      >
        <div style={{
          position: 'absolute',
          top: 3,
          left: value ? 24 : 4,
          width: 24,
          height: 24,
          borderRadius: '50%',
          background: '#fff',
          transition: 'left .2s',
          boxShadow: '0 2px 4px rgba(0,0,0,.2)',
        }} />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const { state, dispatch } = useGame();
  const { settings } = state;
  const [showReset, setShowReset] = useState(false);

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--gray-lt)' }}>
      <TopBar />
      <div style={{ maxWidth: 480, margin: '0 auto', padding: '16px 16px 100px' }}>

        <div style={{ fontSize: 22, fontWeight: 900, marginBottom: 20 }}>⚙️ Innstillinger</div>

        <div style={{ background: '#fff', borderRadius: 20, padding: '0 20px', boxShadow: '0 2px 0 #DDD', marginBottom: 20 }}>
          <Toggle
            label="🔊 Sound"
            subtitle="Norwegian audio for all words"
            value={settings.audioEnabled}
            onChange={() => dispatch({ type: 'TOGGLE_AUDIO' })}
          />
          <Toggle
            label="✨ Animations"
            subtitle="Confetti and celebration effects"
            value={settings.animationsEnabled}
            onChange={() => dispatch({ type: 'TOGGLE_ANIMATIONS' })}
          />
          <Toggle
            label="♾️ Infinite Hearts"
            subtitle="Never run out — great for younger kids"
            value={settings.infiniteHearts}
            onChange={() => dispatch({ type: 'TOGGLE_INFINITE_HEARTS' })}
          />
        </div>

        <div style={{ background: '#fff', borderRadius: 20, padding: '20px', boxShadow: '0 2px 0 #DDD', marginBottom: 20 }}>
          <div style={{ fontWeight: 800, marginBottom: 4 }}>🇳🇴 Norwegian Voice</div>
          <div style={{ fontSize: 13, color: 'var(--gray-dk)', marginBottom: 16 }}>
            For the best audio, add Norwegian language to your device:
            Windows → Settings → Time & Language → Language → Add "Norsk Bokmål"
          </div>
        </div>

        <Button variant="danger" onClick={() => setShowReset(true)} fullWidth>
          🗑️ Reset all progress
        </Button>

        {showReset && (
          <Modal onClose={() => setShowReset(false)}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>⚠️</div>
            <div style={{ fontSize: 20, fontWeight: 900, marginBottom: 8 }}>Reset everything?</div>
            <div style={{ fontSize: 14, color: 'var(--gray-dk)', marginBottom: 24 }}>
              This will delete all your progress, XP, badges, and streak. This cannot be undone!
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <Button variant="ghost" onClick={() => setShowReset(false)} fullWidth>Cancel</Button>
              <Button variant="danger" onClick={() => { dispatch({ type: 'RESET_PROGRESS' }); setShowReset(false); }} fullWidth>
                Reset
              </Button>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
}
