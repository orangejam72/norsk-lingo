# Product Requirements Document — Nog-app

**Product**: Nog-app (Norwegian Learning App for Children)  
**Version**: 1.0  
**Author**: Jaime Bourne  
**Date**: 2026-04-27  
**Status**: Active Development

---

## 1. Overview

### 1.1 Problem Statement

Children learning Norwegian as a second language lack engaging, age-appropriate digital tools. Existing apps are either designed for adults, require subscriptions, or don't support Norwegian well. Parents and educators need a free, browser-based solution that children can use independently.

### 1.2 Product Vision

Nog-app is a gamified Norwegian vocabulary and grammar learning app for children aged 5–12. It delivers bite-sized lessons with audio, animation, and reward mechanics — modelled on Duolingo's engagement patterns — but focused specifically on everyday Norwegian for English-speaking children.

### 1.3 Success Metrics

| Metric | Target |
|--------|--------|
| Lesson completion rate | ≥ 70% per session |
| Return rate (day 2) | ≥ 50% of new users |
| Audio play rate | ≥ 80% of exercise interactions |
| Average session length | 8–12 minutes |
| Words learned per session | ≥ 5 |

---

## 2. Target Users

### Primary User: Child Learner (ages 5–12)

- Has limited or no Norwegian exposure
- Motivated by rewards, games, and visual feedback
- Needs large tap targets, simple instructions, and immediate feedback
- May use a tablet or phone in portrait orientation

### Secondary User: Parent / Teacher

- Sets up the app for the child
- May enable "Infinite Hearts" for younger children
- Interested in progress visibility (badges, level, XP)
- Does not need an account or login

---

## 3. Scope

### 3.1 In Scope (v1.0)

- 100 Norwegian Bokmål vocabulary words across 10 categories
- 20 structured lessons at 3 difficulty levels
- 5 exercise types (Flashcard, Multiple Choice, Matching Pairs, Fill-in-Blank, Word Sort)
- Text-to-speech audio using browser Web Speech API
- XP system with 5 levels (Norwegian names)
- Hearts/lives system with daily refill
- Daily streak tracking
- 12 achievement badges with Norwegian names
- Celebration animations (confetti, level-up banner, badge modal)
- Child onboarding (name + avatar selection)
- Settings (audio toggle, animation toggle, infinite hearts, progress reset)
- Fully offline-capable after first load (no network calls during gameplay)
- localStorage persistence (no account, no server)
- Responsive layout optimised for mobile (max-width 480px)
- Deployable as static site (Vercel, Netlify, GitHub Pages)

### 3.2 Out of Scope (v1.0)

- User accounts or cloud sync
- Multiplayer or social features
- Writing / typing exercises (keyboard input)
- Listening exercises (audio-only questions)
- Parent dashboard
- Push notifications
- In-app purchases
- Languages other than Norwegian Bokmål
- Nynorsk variant

### 3.3 Future Roadmap (v2.0+)

- 100 additional words (transport, weather, clothing, school supplies)
- Typing exercises for older children (ages 10+)
- Parent dashboard with session history
- Offline PWA with service worker
- Text alternatives for audio (accessibility)
- Dialect/Nynorsk toggle
- Weekly XP leaderboard (anonymous, opt-in)

---

## 4. Functional Requirements

### 4.1 Onboarding

| ID | Requirement | Priority |
|----|-------------|----------|
| F-01 | First launch shows name input + avatar picker before any lesson content | Must |
| F-02 | Name input: free text, max 20 characters, required | Must |
| F-03 | Avatar picker: 8 preset emoji characters, tap to select | Must |
| F-04 | Profile stored in localStorage; onboarding skipped on return visits | Must |

### 4.2 Home Screen

| ID | Requirement | Priority |
|----|-------------|----------|
| F-05 | Display 10 category cards in a 2-column grid | Must |
| F-06 | Each card shows: category emoji, Norwegian name, English name, progress bar, lesson count | Must |
| F-07 | Completed categories shown in filled colour | Must |
| F-08 | Level banner at top shows current level name (Norwegian), XP total, streak | Must |

### 4.3 Category Map

| ID | Requirement | Priority |
|----|-------------|----------|
| F-09 | Display lessons as a vertical path with connector lines | Must |
| F-10 | First lesson always unlocked; subsequent lessons unlock on completion of prior | Must |
| F-11 | Locked lessons shown greyed with lock icon | Must |
| F-12 | Completed lessons show star rating (1–3 stars) | Must |
| F-13 | Active/unlocked lesson shows animated pulse ring | Must |

### 4.4 Lesson Engine

| ID | Requirement | Priority |
|----|-------------|----------|
| F-14 | Lessons contain a pre-authored sequence of exercises | Must |
| F-15 | Progress bar in TopBar advances with each completed exercise | Must |
| F-16 | Correct answer awards XP immediately; XP counter animates | Must |
| F-17 | Wrong answer loses 1 heart (except Flashcard self-report) | Must |
| F-18 | 0 hearts ends the lesson with an encouragement screen ("Prøv igjen!") | Must |
| F-19 | Completing all exercises triggers the Results screen | Must |

### 4.5 Exercise Types

| ID | Requirement | Priority |
|----|-------------|----------|
| F-20 | **Flashcard**: shows Norwegian word + emoji + speaker; tap to flip to English + phonetic; self-report buttons | Must |
| F-21 | **Multiple Choice**: question + 4 buttons; auto-grade; green/red feedback; +10 XP correct | Must |
| F-22 | **Matching Pairs**: two columns (Norwegian / English); tap to select and match; +8 XP per pair | Must |
| F-23 | **Fill-in-Blank**: sentence with blank; word chip options; +12 XP correct | Must |
| F-24 | **Word Sort**: scrambled word chips; tap into sentence slots; check button; +20 XP correct | Must |
| F-25 | All exercises play Norwegian TTS when correct answer is shown | Must |
| F-26 | All exercises display speaker button to replay TTS manually | Must |

### 4.6 Audio

| ID | Requirement | Priority |
|----|-------------|----------|
| F-27 | Use Web Speech API (`SpeechSynthesis`) — no external API calls | Must |
| F-28 | Voice selection priority: `nb-NO` → any `nb-*` or `no-*` → system default | Must |
| F-29 | TTS rate: 0.75 (slower than default for learners); pitch: 1.1 | Must |
| F-30 | Speaker button shows pulsing animation while speaking | Must |
| F-31 | If no Norwegian voice found, show a one-time Settings tip to install the language pack | Should |
| F-32 | Audio can be globally disabled in Settings | Must |

### 4.7 Gamification

| ID | Requirement | Priority |
|----|-------------|----------|
| F-33 | XP displayed in TopBar at all times; animates on change | Must |
| F-34 | 5 hearts displayed in TopBar; each wrong answer reduces by 1 | Must |
| F-35 | Hearts refill to 5 at the start of each new calendar day | Must |
| F-36 | Streak increments if user completes at least 1 lesson on consecutive days; resets after 2-day gap | Must |
| F-37 | Level thresholds: 0/100/250/500/1000 XP for levels 1–5 | Must |
| F-38 | Level-up banner appears on screen when threshold crossed | Must |
| F-39 | 12 badges with unlock conditions (category completion, XP milestones, streak milestones) | Must |
| F-40 | Badge unlock modal appears immediately after condition is met | Must |
| F-41 | Results screen shows: star rating, XP earned, Continue button | Must |
| F-42 | Full-screen confetti burst plays on lesson completion | Must |
| F-43 | Infinite Hearts mode available in Settings (no heart loss, for younger children) | Must |

### 4.8 Settings

| ID | Requirement | Priority |
|----|-------------|----------|
| F-44 | Toggle: Audio on/off | Must |
| F-45 | Toggle: Animations on/off | Must |
| F-46 | Toggle: Infinite Hearts | Must |
| F-47 | Reset all progress (with confirmation modal) | Must |
| F-48 | Norwegian voice installation instructions displayed | Should |

---

## 5. Non-Functional Requirements

### 5.1 Performance

| ID | Requirement |
|----|-------------|
| NF-01 | Initial page load < 2s on 4G connection |
| NF-02 | Lesson navigation transitions < 200ms |
| NF-03 | No network requests during gameplay (all assets bundled) |
| NF-04 | Bundle size < 500KB gzipped |

### 5.2 Accessibility

| ID | Requirement |
|----|-------------|
| NF-05 | All interactive elements have minimum touch target of 56×56px |
| NF-06 | Colour contrast ratios meet WCAG AA (4.5:1 for text, 3:1 for UI elements) |
| NF-07 | Font size minimum 14px; primary content 16px+ |
| NF-08 | All exercise feedback communicated visually (not audio-only) |

### 5.3 Compatibility

| ID | Requirement |
|----|-------------|
| NF-09 | Supports Chrome 100+, Firefox 100+, Safari 16+, Edge 100+ |
| NF-10 | Responsive layout: mobile-first, max-width 480px, works on tablets |
| NF-11 | Works in private/incognito mode (graceful localStorage failure) |
| NF-12 | No Internet Explorer support required |

### 5.4 Security & Privacy

| ID | Requirement |
|----|-------------|
| NF-13 | No personally identifiable information sent to any server |
| NF-14 | No cookies, no analytics, no tracking |
| NF-15 | No external API calls during runtime (fonts loaded via CDN at initial load only) |

---

## 6. Content Specification

### 6.1 Vocabulary Accuracy Standards

- All Norwegian words verified against standard Bokmål orthography
- Article assignments (en/ei/et) follow standard Bokmål grammar
- Plural forms reflect standard declension patterns
- Phonetic hints use English-approximate pronunciation for child readers

### 6.2 Grammar Coverage (by level)

| Level | Grammar Concepts |
|-------|-----------------|
| Beginner | Indefinite articles (en/ei/et), standalone vocabulary |
| Intermediate | Definite form suffixes, adjective agreement (-t for neuter), possessives (min/mi/mitt), "det er" construction, day-of-week patterns, plural formation |
| Advanced | Present tense -er conjugation (uniform), subject-verb inversion in questions, negation with "ikke", multi-clause sentences |

### 6.3 Lesson Sequencing Rules

1. Within a category, lessons are ordered from Beginner → Intermediate → Advanced
2. Each lesson unlocks only after the previous lesson in that category is completed
3. Each lesson contains 4–7 exercises mixing at least 2 different exercise types
4. Flashcard exercises always precede graded exercises on the same vocabulary
5. Word Sort exercises reserved for Intermediate and Advanced lessons only

---

## 7. Design Principles

1. **Child-first**: Every decision optimised for the 6-year-old, not the parent
2. **Reward over punishment**: Wrong answers lose hearts (reversible) but never lose XP
3. **Audio always available**: Speaker button visible on every exercise
4. **No dead ends**: 0 hearts → encouraging screen with a path back, not a failure state
5. **Norwegian in the UI**: Level names, badge names, lesson titles in Norwegian — the app teaches through its own copy
6. **Instant feedback**: Every tap has a visual response within 100ms

---

## 8. Technical Architecture

```
Browser
  └── React 18 (Vite 5 build)
       ├── GameContext (useReducer) ──► localStorage
       ├── Web Speech API (nb-NO TTS)
       └── Static assets (bundled)

Deploy: Vercel (static, CDN-distributed)
```

No backend. No database. No user accounts. All state is local to the device.

---

## 9. Acceptance Criteria

The product is shippable when:

- [ ] All 100 words display correctly with emoji, Norwegian text, English translation, and article
- [ ] All 20 lessons are completable without errors
- [ ] All 5 exercise types function correctly and award correct XP
- [ ] Audio plays on all exercises in Chrome on Windows with Norwegian voice installed
- [ ] Graceful fallback when no Norwegian voice is available
- [ ] Hearts refill correctly on a new day (manually testable via localStorage)
- [ ] All 12 badges unlock at the correct conditions
- [ ] Progress persists across page refreshes
- [ ] App builds with `npm run build` without errors
- [ ] Built app loads correctly via `npx serve dist`
- [ ] Deployed Vercel URL loads the app with no console errors
