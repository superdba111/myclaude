import { Rating } from '../types'

interface Props {
  onRate: (rating: Rating) => void
}

const RATINGS: { key: Rating; label: string; zh: string; style: string }[] = [
  {
    key: 'again',
    label: 'Again',
    zh: '再来',
    style: 'border-red-300 text-red-500 hover:bg-red-50',
  },
  {
    key: 'hard',
    label: 'Hard',
    zh: '难',
    style: 'border-orange-300 text-orange-500 hover:bg-orange-50',
  },
  {
    key: 'good',
    label: 'Good',
    zh: '好',
    style: 'border-blue-300 text-blue-600 hover:bg-blue-50',
  },
  {
    key: 'easy',
    label: 'Easy',
    zh: '易',
    style: 'border-green-300 text-green-600 hover:bg-green-50',
  },
]

export function RatingButtons({ onRate }: Props) {
  return (
    <div className="flex gap-3 w-full">
      {RATINGS.map(({ key, label, zh, style }) => (
        <button
          key={key}
          onClick={() => onRate(key)}
          className={`flex-1 flex flex-col items-center py-3 rounded-xl border text-sm font-medium transition-colors ${style}`}
        >
          <span className="text-base">{zh}</span>
          <span className="text-xs opacity-70 mt-0.5">{label}</span>
        </button>
      ))}
    </div>
  )
}
