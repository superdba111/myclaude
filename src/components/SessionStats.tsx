import { SessionStats as Stats } from '../types'

interface Props {
  stats: Stats
}

export function SessionStats({ stats }: Props) {
  const { totalDue, remaining } = stats
  const done = totalDue - remaining
  const progressPercent = totalDue > 0 ? (done / totalDue) * 100 : 0

  return (
    <div className="w-full max-w-lg space-y-1.5">
      <div className="flex justify-between text-xs text-gray-400">
        <span>{done} / {totalDue} 完了</span>
        <span>{remaining} 残り</span>
      </div>
      <div className="w-full h-0.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gray-800 rounded-full transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  )
}
