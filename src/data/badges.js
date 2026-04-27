export const badges = [
  { id: 'first_lesson',   name: 'Første time',          emoji: '🌟', description: 'Complete your first lesson!',       condition: { type: 'any_lesson' } },
  { id: 'animal_lover',   name: 'Dyrevenn',             emoji: '🐾', description: 'Complete all Animals lessons!',     condition: { type: 'category', category: 'animals' } },
  { id: 'color_master',   name: 'Fargemester',          emoji: '🎨', description: 'Complete all Colors lessons!',      condition: { type: 'category', category: 'colors' } },
  { id: 'number_wizard',  name: 'Talltryllekunstner',   emoji: '🔢', description: 'Complete all Numbers lessons!',     condition: { type: 'category', category: 'numbers' } },
  { id: 'food_fan',       name: 'Matkjenner',           emoji: '🍎', description: 'Complete all Food lessons!',        condition: { type: 'category', category: 'food' } },
  { id: 'week_expert',    name: 'Ukeekspert',           emoji: '📅', description: 'Complete all Days lessons!',        condition: { type: 'category', category: 'days' } },
  { id: 'home_hero',      name: 'Hjemmehelt',           emoji: '🏠', description: 'Complete all Home lessons!',        condition: { type: 'category', category: 'home' } },
  { id: 'family_star',    name: 'Familiestjerne',       emoji: '👨‍👩‍👧', description: 'Complete all Family lessons!',    condition: { type: 'category', category: 'family' } },
  { id: 'streak_3',       name: 'Tre dager på rad',     emoji: '🔥', description: '3-day streak!',                    condition: { type: 'streak', value: 3 } },
  { id: 'streak_7',       name: 'Ukens Kriger',         emoji: '🔥🔥', description: '7-day streak!',                  condition: { type: 'streak', value: 7 } },
  { id: 'xp_100',         name: 'Hundre poeng',         emoji: '💯', description: 'Earn 100 XP!',                     condition: { type: 'xp', value: 100 } },
  { id: 'xp_500',         name: 'Femhundre poeng',      emoji: '🏆', description: 'Earn 500 XP!',                     condition: { type: 'xp', value: 500 } },
];
