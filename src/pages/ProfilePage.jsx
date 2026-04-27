import { useGame } from '../context/GameContext';
import { badges as allBadges } from '../data/badges';
import Badge from '../components/ui/Badge';
import TopBar from '../components/layout/TopBar';
import ProgressBar from '../components/ui/ProgressBar';
import { xpToLevel, levelNames } from '../utils/norwegianUtils';

const XP_THRESHOLDS = [0, 100, 250, 500, 1000, 9999];
const AVATARS = ['🦊', '🐼', '🦁', '🐸', '🦋', '🐧', '🦄', '🐙'];

export default function ProfilePage() {
  const { state, dispatch } = useGame();
  const { xp, level, streak, badges, profile } = state;

  const currentThreshold = XP_THRESHOLDS[level - 1] ?? 0;
  const nextThreshold = XP_THRESHOLDS[level] ?? 9999;
  const progressInLevel = xp - currentThreshold;
  const neededForNext = nextThreshold - currentThreshold;
  const avatar = AVATARS[profile?.avatarIndex ?? 0];

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--gray-lt)' }}>
      <TopBar />
      <div style={{ maxWidth: 480, margin: '0 auto', padding: '16px 16px 100px' }}>

        {/* Profile card */}
        <div style={{
          background: 'linear-gradient(135deg, var(--purple), var(--blue))',
          borderRadius: 20,
          padding: '24px',
          color: '#fff',
          textAlign: 'center',
          boxShadow: '0 6px 0 rgba(0,0,0,.15)',
          marginBottom: 20,
        }}>
          <div style={{ fontSize: 72, animation: 'bounce 2s infinite' }}>{avatar}</div>
          <div style={{ fontSize: 24, fontWeight: 900, marginTop: 8 }}>
            {profile?.name || 'Lærling'}
          </div>
          <div style={{ fontSize: 16, opacity: .9 }}>
            Level {level} — {levelNames[level]?.no}
          </div>

          <div style={{ marginTop: 16, padding: '0 12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, opacity: .8, marginBottom: 4 }}>
              <span>⭐ {xp} XP</span>
              <span>{level < 5 ? `${nextThreshold - xp} to Level ${level + 1}` : 'MAX LEVEL!'}</span>
            </div>
            <ProgressBar
              value={progressInLevel}
              max={neededForNext}
              color="rgba(255,255,255,.8)"
              height={10}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 16, fontSize: 14, fontWeight: 800 }}>
            <div>🔥 {streak.count}<br /><span style={{ fontWeight: 600, opacity: .8 }}>day streak</span></div>
            <div>⭐ {xp}<br /><span style={{ fontWeight: 600, opacity: .8 }}>total XP</span></div>
          </div>
        </div>

        {/* Badges */}
        <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>Merker / Badges</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {allBadges.map(badge => (
            <Badge key={badge.id} badge={badge} unlocked={badges[badge.id]?.unlocked} />
          ))}
        </div>
      </div>
    </div>
  );
}
