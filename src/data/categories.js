export const categories = [
  { id: 'greetings', name: 'Greetings', norwegianName: 'Hilsener', emoji: '👋', color: '#FF6B6B', bg: '#FFF0F0' },
  { id: 'family',    name: 'Family',    norwegianName: 'Familie',  emoji: '👨‍👩‍👧', color: '#FF9F43', bg: '#FFF5E6' },
  { id: 'home',      name: 'Home',      norwegianName: 'Hjemme',   emoji: '🏠', color: '#54A0FF', bg: '#EDF5FF' },
  { id: 'buildings', name: 'Buildings', norwegianName: 'Bygninger', emoji: '🏫', color: '#5F27CD', bg: '#F0EBFF' },
  { id: 'days',      name: 'Days',      norwegianName: 'Ukedager', emoji: '📅', color: '#00D2D3', bg: '#E6FAFA' },
  { id: 'numbers',   name: 'Numbers',   norwegianName: 'Tall',     emoji: '🔢', color: '#FF9FF3', bg: '#FFF0FE' },
  { id: 'colors',    name: 'Colors',    norwegianName: 'Farger',   emoji: '🎨', color: '#FECA57', bg: '#FFFBE6' },
  { id: 'animals',   name: 'Animals',   norwegianName: 'Dyr',      emoji: '🐾', color: '#48DBFB', bg: '#E6F9FF' },
  { id: 'food',      name: 'Food',      norwegianName: 'Mat',      emoji: '🍎', color: '#FF6B81', bg: '#FFF0F2' },
  { id: 'body',      name: 'Body',      norwegianName: 'Kroppen',  emoji: '🦴', color: '#1DD1A1', bg: '#E6FBF5' },
];

export const categoryMap = Object.fromEntries(categories.map(c => [c.id, c]));
