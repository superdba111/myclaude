export interface VocabCard {
  id: string
  japanese: string
  reading: string
  romaji: string
  chinese: string
  examples: {
    japanese: string
    reading: string
    chinese: string
  }[]
}

export interface CardState {
  id: string
  interval: number
  easeFactor: number
  nextReview: number
  totalReviews: number
  correctReviews: number
}

export type Rating = 'again' | 'hard' | 'good' | 'easy'

export interface SessionStats {
  totalDue: number
  remaining: number
}
