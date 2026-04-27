import { useState, useCallback } from 'react';
import { lessonMap } from '../data/lessons';
import { useGame } from '../context/GameContext';
import ExerciseWrapper from '../components/exercises/ExerciseWrapper';
import Flashcard from '../components/exercises/Flashcard';
import MultipleChoice from '../components/exercises/MultipleChoice';
import MatchingPairs from '../components/exercises/MatchingPairs';
import FillInBlank from '../components/exercises/FillInBlank';
import WordSort from '../components/exercises/WordSort';
import Button from '../components/ui/Button';
import CelebrationBurst from '../components/animations/CelebrationBurst';

const EXERCISE_MAP = {
  flashcard: Flashcard,
  multiple_choice: MultipleChoice,
  matching: MatchingPairs,
  fill_in_blank: FillInBlank,
  word_sort: WordSort,
};

export default function LessonScreen({ lessonId, onBack, onComplete }) {
  const { state, dispatch } = useGame();
  const lesson = lessonMap[lessonId];
  const exercises = lesson?.exercises || [];

  const [index, setIndex] = useState(0);
  const [sessionXP, setSessionXP] = useState(0);
  const [finished, setFinished] = useState(false);
  const [noHearts, setNoHearts] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  const currentExercise = exercises[index];
  const ExerciseComponent = currentExercise ? EXERCISE_MAP[currentExercise.type] : null;

  const handleResult = useCallback(({ correct, xp, loseHeart }) => {
    if (xp > 0) {
      dispatch({ type: 'AWARD_XP', amount: xp });
      setSessionXP(prev => prev + xp);
    }
    if (loseHeart && !state.settings.infiniteHearts) {
      dispatch({ type: 'LOSE_HEART' });
      const remaining = state.hearts - 1;
      if (remaining <= 0) {
        setTimeout(() => setNoHearts(true), 500);
        return;
      }
    }

    setTimeout(() => {
      const next = index + 1;
      if (next >= exercises.length) {
        finishLesson(sessionXP + (xp || 0));
      } else {
        setIndex(next);
      }
    }, 1000);
  }, [index, exercises.length, sessionXP, state.hearts, state.settings.infiniteHearts]);

  function finishLesson(totalXP) {
    const heartsLeft = state.settings.infiniteHearts ? 5 : state.hearts;
    const stars = heartsLeft >= 5 ? 3 : heartsLeft >= 3 ? 2 : 1;
    dispatch({ type: 'COMPLETE_LESSON', lessonId, stars, xpEarned: lesson.xpReward });
    setShowBurst(true);
    setFinished(true);
  }

  if (noHearts) {
    return (
      <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center', gap: 20 }}>
        <div style={{ fontSize: 80 }}>💔</div>
        <div style={{ fontSize: 28, fontWeight: 900 }}>Prøv igjen!</div>
        <div style={{ fontSize: 16, color: 'var(--gray-dk)' }}>You ran out of hearts. Come back tomorrow for more, or use infinite hearts mode!</div>
        <Button onClick={onBack} fullWidth>Back to lessons</Button>
      </div>
    );
  }

  if (finished) {
    const heartsLeft = state.settings.infiniteHearts ? 5 : state.hearts;
    const stars = heartsLeft >= 5 ? 3 : heartsLeft >= 3 ? 2 : 1;
    return (
      <>
        {showBurst && <CelebrationBurst onDone={() => setShowBurst(false)} />}
        <div style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center', gap: 20 }}>
          <div style={{ fontSize: 80 }}>🎉</div>
          <div style={{ fontSize: 30, fontWeight: 900 }}>Bra jobbet!</div>
          <div style={{ fontSize: 20, color: 'var(--gray-dk)' }}>Great job!</div>
          <div style={{ fontSize: 48 }}>{'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}</div>
          <div style={{
            background: 'var(--yellow)',
            borderRadius: 20,
            padding: '16px 32px',
            fontSize: 22,
            fontWeight: 900,
            color: '#fff',
            boxShadow: '0 4px 0 var(--orange)',
          }}>
            +{lesson.xpReward} XP earned!
          </div>
          <Button onClick={onBack} fullWidth>Continue 🚀</Button>
        </div>
      </>
    );
  }

  if (!ExerciseComponent) return null;

  return (
    <ExerciseWrapper onBack={onBack} progress={index} total={exercises.length}>
      <ExerciseComponent
        key={`${lessonId}-${index}`}
        exercise={currentExercise}
        onResult={handleResult}
      />
    </ExerciseWrapper>
  );
}
