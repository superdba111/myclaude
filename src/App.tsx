import { useState } from 'react'
import { useSRS } from './hooks/useSRS'
import { FlashCard } from './components/FlashCard'
import { RatingButtons } from './components/RatingButtons'
import { SessionStats } from './components/SessionStats'
import { DoneScreen } from './components/DoneScreen'
import { Rating } from './types'

export default function App() {
  const { currentCard, stats, isDone, rateCard, getNextReviewTime } = useSRS()
  const [isFlipped, setIsFlipped] = useState(false)

  if (isDone) {
    return <DoneScreen stats={stats} nextReviewTime={getNextReviewTime()} />
  }

  if (!currentCard) return null

  function handleRate(rating: Rating) {
    setIsFlipped(false)
    rateCard(rating)
  }

  return (
    <main className="min-h-screen bg-white flex flex-col items-center pt-10 px-4 pb-8">
      <h1 className="text-sm font-light text-gray-300 tracking-[0.3em] mb-8 uppercase">
        日本語
      </h1>

      <SessionStats stats={stats} />

      <div className="mt-8 w-full max-w-lg">
        <FlashCard key={currentCard.id} card={currentCard} onFlip={setIsFlipped} />
      </div>

      <div className="mt-6 w-full max-w-lg min-h-[80px] flex items-start">
        {isFlipped ? (
          <RatingButtons onRate={handleRate} />
        ) : (
          <p className="w-full text-center text-xs text-gray-300">カードをタップして答えを確認する</p>
        )}
      </div>
    </main>
  )
}
