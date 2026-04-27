import TopBar from '../layout/TopBar';

export default function ExerciseWrapper({ children, onBack, progress, total }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh', background: 'var(--gray-lt)' }}>
      <TopBar onBack={onBack} lessonProgress={progress} lessonTotal={total} />
      <div style={{ flex: 1, padding: '24px 16px 80px', maxWidth: 480, margin: '0 auto', width: '100%' }}>
        {children}
      </div>
    </div>
  );
}
