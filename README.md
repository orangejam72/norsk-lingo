# 🇳🇴 Nog-app — Norwegian Learning App for Children

A Duolingo-style interactive Norwegian language learning app designed for children ages 5–12. Built with React + Vite, runs entirely in the browser with no backend required.

## ✨ Features

- **100 Norwegian words** across 10 everyday categories
- **20 structured lessons** at Beginner, Intermediate, and Advanced levels
- **5 exercise types**: Flashcard, Multiple Choice, Matching Pairs, Fill-in-the-Blank, Word Sort
- **Text-to-speech audio** using the Web Speech API (Norwegian `nb-NO` voice)
- **Gamification**: XP points, hearts/lives, daily streaks, 12 unlockable badges
- **Celebration animations**: confetti bursts, level-up banners, badge unlock modals
- **Progress persistence** via localStorage — no account required
- **Child-friendly UI**: large tap targets, bright colours, emoji-first design

## 📚 Vocabulary Categories

| Category | Norwegian | Words |
|----------|-----------|-------|
| 👋 Greetings | Hilsener | 10 |
| 👨‍👩‍👧 Family | Familie | 10 |
| 🏠 Home | Hjemme | 10 |
| 🏫 Buildings | Bygninger | 10 |
| 📅 Days | Ukedager | 10 |
| 🔢 Numbers | Tall | 10 |
| 🎨 Colors | Farger | 10 |
| 🐾 Animals | Dyr | 10 |
| 🍎 Food | Mat | 10 |
| 🦴 Body | Kroppen | 10 |

## 🎮 XP Levels

| Level | XP Range | Norwegian Name |
|-------|----------|----------------|
| 1 | 0–99 | Nybegynner |
| 2 | 100–249 | Lærling |
| 3 | 250–499 | Elev |
| 4 | 500–999 | Mester |
| 5 | 1000+ | Ekspert |

## 🚀 Getting Started

### Prerequisites
- [Node.js LTS](https://nodejs.org) (v20+)

### Run locally

```bash
git clone https://github.com/orangejam72/Nog-app.git
cd Nog-app
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## 🔊 Norwegian Audio

For native Norwegian pronunciation, add the Norwegian Bokmål language pack:
- **Windows**: Settings → Time & Language → Language → Add "Norsk Bokmål"
- **macOS**: System Settings → General → Language & Region → Add "Norwegian Bokmål"

The app gracefully falls back to the system default voice if Norwegian is unavailable.

## 🏗️ Tech Stack

- **Frontend**: React 18, Vite 5
- **Styling**: Pure CSS with custom properties (no CSS framework)
- **Audio**: Web Speech API (`SpeechSynthesis`)
- **State**: React `useReducer` + `localStorage`
- **No backend, no database, no external dependencies**

## 📁 Project Structure

```
src/
├── data/          # 100 words, 20 lessons, 12 badges, 10 categories
├── context/       # GameContext — global XP/hearts/streak/badge state
├── hooks/         # useAudio, useStreak, useXP, useProgress
├── components/
│   ├── ui/        # Button, ProgressBar, Heart, Badge, Modal, SpeakerButton
│   ├── exercises/ # Flashcard, MultipleChoice, MatchingPairs, FillInBlank, WordSort
│   ├── layout/    # TopBar, BottomNav, PageContainer
│   └── animations/# CelebrationBurst, LevelUpBanner, BadgeUnlock
└── pages/         # Home, CategoryMap, LessonScreen, ProfilePage, SettingsPage
```

## 🌐 Live Demo

Deployed on Vercel: [nog-app.vercel.app](https://nog-app.vercel.app)

## 📄 License

MIT — free for educational use.
