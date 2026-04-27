export function getDefiniteForm(word) {
  if (!word.article) return word.norwegian;
  if (word.article === 'en') return word.norwegian + 'en';
  if (word.article === 'ei') return word.norwegian + 'a';
  if (word.article === 'et') return word.norwegian + 'et';
  return word.norwegian;
}

export function getAdjectiveForm(adjBase, article) {
  if (article === 'et') {
    const irregulars = { rød: 'rødt', grønn: 'grønt', hvit: 'hvitt', svart: 'svart', blå: 'blått', gul: 'gult', brun: 'brunt', lilla: 'lilla', rosa: 'rosa', oransje: 'oransje' };
    return irregulars[adjBase] ?? adjBase + 't';
  }
  return adjBase;
}

export function xpToLevel(xp) {
  if (xp < 100) return 1;
  if (xp < 250) return 2;
  if (xp < 500) return 3;
  if (xp < 1000) return 4;
  return 5;
}

export const levelNames = {
  1: { en: 'Beginner',   no: 'Nybegynner' },
  2: { en: 'Apprentice', no: 'Lærling' },
  3: { en: 'Student',    no: 'Elev' },
  4: { en: 'Master',     no: 'Mester' },
  5: { en: 'Expert',     no: 'Ekspert' },
};
