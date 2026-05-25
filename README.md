# 日本語 Flashcards

A Japanese vocabulary flashcard app with spaced repetition, aimed at Chinese speakers. Cards show Japanese → Chinese translations with reading guides (hiragana + romaji), example sentences, and browser-native text-to-speech pronunciation.

## Features

- **Spaced repetition (SM-2)** — cards are scheduled based on how well you know them. Rating a card *Again* re-queues it within 3 cards; *Easy* pushes it further into the future.
- **50 vocabulary cards** — greetings, numbers, common verbs, adjectives, and everyday phrases.
- **Audio pronunciation** — tap the speaker button to hear the Japanese read aloud at a natural pace (0.85× rate, `ja-JP` voice).
- **Session persistence** — closing and reopening the tab resumes your session from where you left off. Review progress is saved indefinitely in the browser.
- **Done screen** — when all due cards are reviewed, shows the time until your next review session.

## How to use

1. A card is shown face-down with the Japanese word.
2. **Tap the card** to flip it and reveal the Chinese translation, reading, romaji, and example sentences.
3. After flipping, rate how well you knew the word:

| Button | Meaning | Effect |
|--------|---------|--------|
| **Again** | Didn't know it | Card reappears within 3 cards; ease factor drops |
| **Hard** | Recalled with difficulty | Interval ×1.2; ease factor drops slightly |
| **Good** | Recalled correctly | Interval × ease factor |
| **Easy** | Knew it instantly | Interval × ease factor × 1.3; ease factor increases |

4. Repeat until the queue is empty. The app will tell you when to come back for the next session.

## Getting started

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

## Tech stack

| Layer | Technology |
|-------|-----------|
| Framework | [React 18](https://react.dev/) |
| Language | [TypeScript 5](https://www.typescriptlang.org/) (strict mode) |
| Build tool | [Vite 5](https://vitejs.dev/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) with [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP) font |
| SRS algorithm | Custom SM-2 implementation (`src/hooks/useSRS.ts`) |
| Audio | Web Speech API — `SpeechSynthesisUtterance` (`src/hooks/useSpeech.ts`) |
| Persistence | `localStorage` (card states) + `sessionStorage` (active session queue) |
| No backend | All data is static; no server, no database |

## Project structure

```
src/
├── data/vocabulary.ts      # 50 static vocab cards
├── types/index.ts          # VocabCard, CardState, Rating types
├── hooks/
│   ├── useSRS.ts           # Spaced repetition logic + persistence
│   └── useSpeech.ts        # Web Speech API wrapper
└── components/
    ├── FlashCard.tsx        # 3D CSS flip card container
    ├── CardFront.tsx        # Japanese word + speak button
    ├── CardBack.tsx         # Translation, reading, examples
    ├── RatingButtons.tsx    # Again / Hard / Good / Easy
    ├── SessionStats.tsx     # "X remaining / Y total" display
    └── DoneScreen.tsx       # End-of-session screen
```
