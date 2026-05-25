import { useState } from 'react'
import { VocabCard } from '../types'
import { CardFront } from './CardFront'
import { CardBack } from './CardBack'

interface Props {
  card: VocabCard
  onFlip: (flipped: boolean) => void
}

export function FlashCard({ card, onFlip }: Props) {
  const [isFlipped, setIsFlipped] = useState(false)

  function handleClick() {
    setIsFlipped((f) => {
      const next = !f
      onFlip(next)
      return next
    })
  }

  return (
    <div className="flip-card w-full h-72 cursor-pointer select-none" onClick={handleClick}>
      <div className={`flip-card-inner${isFlipped ? ' is-flipped' : ''}`}>
        <div className="flip-card-face">
          <CardFront card={card} />
        </div>
        <div className="flip-card-face flip-card-back">
          <CardBack card={card} />
        </div>
      </div>
    </div>
  )
}
