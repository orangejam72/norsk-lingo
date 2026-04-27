import { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import BottomNav from './components/layout/BottomNav';
import BadgeUnlock from './components/animations/BadgeUnlock';
import LevelUpBanner from './components/animations/LevelUpBanner';
import OnboardingPage from './pages/OnboardingPage';
import Home from './pages/Home';
import CategoryMap from './pages/CategoryMap';
import LessonScreen from './pages/LessonScreen';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';

function AppInner() {
  const { state } = useGame();
  const [tab, setTab] = useState('home');
  const [categoryId, setCategoryId] = useState(null);
  const [lessonId, setLessonId] = useState(null);

  // First launch
  if (!state.profile) return <OnboardingPage />;

  // Lesson in progress — full screen, no nav
  if (lessonId) {
    return (
      <>
        <BadgeUnlock />
        {state.leveledUp && <LevelUpBanner />}
        <LessonScreen
          lessonId={lessonId}
          onBack={() => setLessonId(null)}
          onComplete={() => setLessonId(null)}
        />
      </>
    );
  }

  // Category map
  if (tab === 'home' && categoryId) {
    return (
      <>
        <BadgeUnlock />
        <CategoryMap
          categoryId={categoryId}
          onBack={() => setCategoryId(null)}
          onStartLesson={id => setLessonId(id)}
        />
        <BottomNav active={tab} onNavigate={t => { setCategoryId(null); setTab(t); }} />
      </>
    );
  }

  function handleNavigate(newTab) {
    setCategoryId(null);
    setTab(newTab);
  }

  const page = (() => {
    switch (tab) {
      case 'home':    return <Home onSelectCategory={id => setCategoryId(id)} />;
      case 'profile': return <ProfilePage />;
      case 'settings': return <SettingsPage />;
      default:        return <Home onSelectCategory={id => setCategoryId(id)} />;
    }
  })();

  return (
    <>
      <BadgeUnlock />
      {state.leveledUp && <LevelUpBanner />}
      {page}
      <BottomNav active={tab} onNavigate={handleNavigate} />
    </>
  );
}

export default function App() {
  return (
    <GameProvider>
      <AppInner />
    </GameProvider>
  );
}
