import { createContext, useContext, useReducer, useEffect } from 'react';
import { getFromStorage, saveToStorage } from '../utils/storage';
import { xpToLevel } from '../utils/norwegianUtils';
import { computeNewStreak, todayISO } from '../hooks/useStreak';
import { badges } from '../data/badges';
import { lessons } from '../data/lessons';

const STORAGE_KEY = 'norsk_lingo_progress';

function initialBadges() {
  return Object.fromEntries(badges.map(b => [b.id, { unlocked: false }]));
}

function initialLessons() {
  return Object.fromEntries(lessons.map(l => [l.id, { completed: false, stars: 0, highScore: 0, attempts: 0 }]));
}

const defaultState = {
  profile: null,
  xp: 0,
  level: 1,
  hearts: 5,
  heartLastRefill: todayISO(),
  streak: { count: 0, lastActivityDate: null },
  lessonProgress: initialLessons(),
  badges: initialBadges(),
  settings: { audioEnabled: true, animationsEnabled: true, infiniteHearts: false },
  newBadge: null,
  leveledUp: false,
};

function checkBadges(state) {
  const newBadges = { ...state.badges };
  let newBadgeId = null;

  for (const badge of badges) {
    if (newBadges[badge.id]?.unlocked) continue;

    let unlock = false;
    const { condition } = badge;

    if (condition.type === 'any_lesson') {
      unlock = Object.values(state.lessonProgress).some(l => l.completed);
    } else if (condition.type === 'category') {
      const categoryLessons = lessons.filter(l => l.category === condition.category);
      unlock = categoryLessons.length > 0 && categoryLessons.every(l => state.lessonProgress[l.id]?.completed);
    } else if (condition.type === 'streak') {
      unlock = state.streak.count >= condition.value;
    } else if (condition.type === 'xp') {
      unlock = state.xp >= condition.value;
    }

    if (unlock) {
      newBadges[badge.id] = { unlocked: true, unlockedDate: todayISO() };
      newBadgeId = badge.id;
      break; // reveal one at a time
    }
  }

  return { badges: newBadges, newBadge: newBadgeId };
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PROFILE':
      return { ...state, profile: action.profile };

    case 'AWARD_XP': {
      const newXP = state.xp + action.amount;
      const oldLevel = xpToLevel(state.xp);
      const newLevel = xpToLevel(newXP);
      const next = { ...state, xp: newXP, level: newLevel, leveledUp: newLevel > oldLevel };
      const { badges: updatedBadges, newBadge } = checkBadges(next);
      return { ...next, badges: updatedBadges, newBadge };
    }

    case 'LOSE_HEART': {
      if (state.settings.infiniteHearts) return state;
      return { ...state, hearts: Math.max(0, state.hearts - 1) };
    }

    case 'REFILL_HEARTS':
      return { ...state, hearts: 5, heartLastRefill: todayISO() };

    case 'COMPLETE_LESSON': {
      const { lessonId, stars, xpEarned } = action;
      const existing = state.lessonProgress[lessonId] || { completed: false, stars: 0, highScore: 0, attempts: 0 };
      const newXP = state.xp + xpEarned;
      const oldLevel = xpToLevel(state.xp);
      const newLevel = xpToLevel(newXP);
      const updated = {
        ...state,
        xp: newXP,
        level: newLevel,
        leveledUp: newLevel > oldLevel,
        lessonProgress: {
          ...state.lessonProgress,
          [lessonId]: {
            completed: true,
            stars: Math.max(existing.stars, stars),
            highScore: Math.max(existing.highScore, xpEarned),
            attempts: (existing.attempts || 0) + 1,
          },
        },
        streak: computeNewStreak(state.streak.count, state.streak.lastActivityDate || todayISO(), todayISO()),
      };
      const { badges: updatedBadges, newBadge } = checkBadges(updated);
      return { ...updated, badges: updatedBadges, newBadge };
    }

    case 'CLEAR_NEW_BADGE':
      return { ...state, newBadge: null };

    case 'CLEAR_LEVEL_UP':
      return { ...state, leveledUp: false };

    case 'UPDATE_STREAK': {
      const streak = computeNewStreak(state.streak.count, state.streak.lastActivityDate || todayISO(), todayISO());
      const next = { ...state, streak };
      const { badges: updatedBadges, newBadge } = checkBadges(next);
      return { ...next, badges: updatedBadges, newBadge };
    }

    case 'TOGGLE_AUDIO':
      return { ...state, settings: { ...state.settings, audioEnabled: !state.settings.audioEnabled } };

    case 'TOGGLE_ANIMATIONS':
      return { ...state, settings: { ...state.settings, animationsEnabled: !state.settings.animationsEnabled } };

    case 'TOGGLE_INFINITE_HEARTS':
      return { ...state, settings: { ...state.settings, infiniteHearts: !state.settings.infiniteHearts } };

    case 'RESET_PROGRESS':
      return { ...defaultState, settings: state.settings };

    case 'HYDRATE':
      return { ...defaultState, ...action.state };

    default:
      return state;
  }
}

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, defaultState, () => {
    const saved = getFromStorage(STORAGE_KEY, null);
    if (!saved) return defaultState;
    return {
      ...defaultState,
      ...saved,
      lessonProgress: { ...initialLessons(), ...saved.lessonProgress },
      badges: { ...initialBadges(), ...saved.badges },
    };
  });

  // Persist on every change
  useEffect(() => {
    saveToStorage(STORAGE_KEY, state);
  }, [state]);

  // On mount: refill hearts if new day
  useEffect(() => {
    if (state.heartLastRefill !== todayISO()) {
      dispatch({ type: 'REFILL_HEARTS' });
    }
  }, []);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  return useContext(GameContext);
}
