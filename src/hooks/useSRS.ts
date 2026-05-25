import { useState, useCallback } from 'react'
import { VocabCard, CardState, Rating, SessionStats } from '../types'
import { vocabulary } from '../data/vocabulary'

const STORAGE_KEY = 'jp_flashcard_states'
const SESSION_KEY = 'jp_flashcard_session'

function initCardState(id: string): CardState {
  return {
    id,
    interval: 1,
    easeFactor: 2.5,
    nextReview: Date.now(),
    totalReviews: 0,
    correctReviews: 0,
  }
}

function applyRating(state: CardState, rating: Rating): CardState {
  const ef = state.easeFactor
  const iv = state.interval
  let newInterval: number
  let newEF: number

  switch (rating) {
    case 'again':
      newInterval = 1
      newEF = Math.max(1.3, ef - 0.2)
      break
    case 'hard':
      newInterval = Math.max(1, Math.ceil(iv * 1.2))
      newEF = Math.max(1.3, ef - 0.15)
      break
    case 'good':
      newInterval = Math.ceil(iv * ef)
      newEF = ef
      break
    case 'easy':
      newInterval = Math.ceil(iv * ef * 1.3)
      newEF = ef + 0.1
      break
  }

  const isCorrect = rating === 'good' || rating === 'easy'

  return {
    ...state,
    interval: newInterval,
    easeFactor: newEF,
    nextReview: Date.now() + newInterval * 86400000,
    totalReviews: state.totalReviews + 1,
    correctReviews: state.correctReviews + (isCorrect ? 1 : 0),
  }
}

function loadStates(): Record<string, CardState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as Record<string, CardState>
  } catch {
    // corrupted storage — fall through
  }
  return {}
}

function saveStates(states: Record<string, CardState>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(states))
  } catch {
    // quota exceeded — continue in memory
  }
}

function loadSessionQueue(): string[] | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (raw) return JSON.parse(raw) as string[]
  } catch {
    // ignore
  }
  return null
}

function saveSessionQueue(queue: string[]): void {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(queue))
  } catch {
    // ignore
  }
}

function clearSessionQueue(): void {
  sessionStorage.removeItem(SESSION_KEY)
}

function getDueIds(states: Record<string, CardState>): string[] {
  const t = Date.now()
  return vocabulary
    .map((c) => c.id)
    .filter((id) => {
      const s = states[id]
      return !s || s.nextReview <= t
    })
}

export function useSRS() {
  const [cardStates] = useState<Record<string, CardState>>(loadStates)

  const [sessionQueue, setSessionQueue] = useState<string[]>(() => {
    const persisted = loadSessionQueue()
    if (persisted && persisted.length > 0) return persisted
    const states = loadStates()
    const due = getDueIds(states)
    saveSessionQueue(due)
    return due
  })

  const [totalDue] = useState<number>(() => {
    const persisted = loadSessionQueue()
    if (persisted && persisted.length > 0) return persisted.length
    return getDueIds(loadStates()).length
  })

  const currentCardId = sessionQueue[0] ?? null
  const currentCard: VocabCard | null = currentCardId
    ? (vocabulary.find((c) => c.id === currentCardId) ?? null)
    : null

  const stats: SessionStats = {
    totalDue,
    remaining: sessionQueue.length,
  }

  const getNextReviewTime = (): number | null => {
    const states = loadStates()
    const times = Object.values(states).map((s) => s.nextReview)
    if (times.length === 0) return null
    return Math.min(...times)
  }

  const rateCard = useCallback(
    (rating: Rating) => {
      if (!currentCardId) return

      const existing = cardStates[currentCardId] ?? initCardState(currentCardId)
      const updated = applyRating(existing, rating)
      const nextStates = { ...loadStates(), [currentCardId]: updated }
      saveStates(nextStates)

      setSessionQueue((prev) => {
        let next: string[]

        if (rating === 'again') {
          const rest = prev.slice(1)
          const insertAt = Math.min(3, rest.length)
          next = [...rest.slice(0, insertAt), currentCardId, ...rest.slice(insertAt)]
        } else {
          next = prev.slice(1)
        }

        if (next.length === 0) {
          clearSessionQueue()
        } else {
          saveSessionQueue(next)
        }
        return next
      })
    },
    [currentCardId, cardStates],
  )

  const isDone = sessionQueue.length === 0

  return {
    currentCard,
    stats,
    isDone,
    rateCard,
    getNextReviewTime,
  }
}
