import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { badges } from '../../data/badges';
import { useGame } from '../../context/GameContext';

export default function BadgeUnlock() {
  const { state, dispatch } = useGame();
  if (!state.newBadge) return null;

  const badge = badges.find(b => b.id === state.newBadge);
  if (!badge) return null;

  return (
    <Modal onClose={() => dispatch({ type: 'CLEAR_NEW_BADGE' })}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--gray)', textTransform: 'uppercase', letterSpacing: 2 }}>
          Ny merke!
        </div>
        <div style={{ fontSize: 72, animation: 'bounce 1s infinite' }}>{badge.emoji}</div>
        <div style={{ fontSize: 24, fontWeight: 900 }}>{badge.name}</div>
        <div style={{ fontSize: 15, color: 'var(--gray-dk)' }}>{badge.description}</div>
        <Button onClick={() => dispatch({ type: 'CLEAR_NEW_BADGE' })} fullWidth>
          Supert! 🎉
        </Button>
      </div>
    </Modal>
  );
}
