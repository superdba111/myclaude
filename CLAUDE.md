# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start Vite dev server (localhost:5173)
npm run build      # tsc type-check + Vite production build → dist/
npm run preview    # serve the dist/ build locally
```

No test runner is configured. Type-checking is the primary correctness gate: `tsc --noEmit` (or `npm run build`).

## Architecture

Single-page React + Vite + Tailwind app. No routing — the entire app lives in `App.tsx`.

**Data flow:**
- `src/data/vocabulary.ts` — static array of 50 `VocabCard` objects (JP/reading/romaji/ZH + example sentences). This is the only data source; there is no backend.
- `src/hooks/useSRS.ts` — all spaced-repetition logic. Implements a simplified SM-2 algorithm. Card states (`interval`, `easeFactor`, `nextReview`) are persisted to `localStorage` (`jp_flashcard_states`). The current session queue (ordered list of due card IDs) survives page reloads via `sessionStorage` (`jp_flashcard_session`).
- `src/hooks/useSpeech.ts` — thin wrapper around the Web Speech API (`SpeechSynthesisUtterance`, `lang: 'ja-JP'`).
- `App.tsx` — composes `useSRS`, owns the `isFlipped` state, and conditionally renders the study view or `DoneScreen`.

**Key SRS details:**
- `'again'` re-inserts the card at position 3 in the queue (not back to end).
- `easeFactor` min is 1.3; `'easy'` applies a 1.3× interval bonus on top of the EF multiplier.
- Session is considered done when the queue empties; `DoneScreen` calls `getNextReviewTime()` which scans all stored states for the earliest `nextReview` timestamp.

**Component tree:**
```
App
├── SessionStats       — "X / Y" progress display
├── FlashCard          — 3D CSS flip card, delegates to:
│   ├── CardFront      — shows Japanese + reading, speaks on mount via useSpeech
│   └── CardBack       — shows Chinese translation + example sentences
├── RatingButtons      — again / hard / good / easy (shown only after flip)
└── DoneScreen         — shown when queue is empty
```

**Styling:** Tailwind utility classes only. Custom flip-card CSS (3D transform) lives in `src/index.css`.

**TypeScript:** strict mode with `noUnusedLocals` and `noUnusedParameters` — the build will fail on unused variables.
