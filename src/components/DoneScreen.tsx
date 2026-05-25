import { SessionStats } from '../types'

interface Props {
  stats: SessionStats
  nextReviewTime: number | null
}

function formatTime(ms: number): string {
  const date = new Date(ms)
  const now = new Date()
  const diffH = Math.round((ms - Date.now()) / 3600000)

  if (date.toDateString() === now.toDateString()) {
    return `今日 ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`
  }
  if (diffH < 48) {
    return `明日 ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`
  }
  return `${date.getMonth() + 1}月${date.getDate()}日`
}

export function DoneScreen({ stats, nextReviewTime }: Props) {
  function handleReset() {
    sessionStorage.clear()
    window.location.reload()
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 text-center gap-6">
      <div className="space-y-2">
        <p className="text-5xl font-light text-gray-800">大丈夫！</p>
        <p className="text-gray-400 text-sm tracking-wide">今日の学習が終わりました</p>
      </div>

      <div className="space-y-1">
        <p className="text-2xl font-light text-gray-700">{stats.totalDue}</p>
        <p className="text-xs text-gray-400">カード復習完了</p>
      </div>

      {nextReviewTime !== null && (
        <p className="text-sm text-gray-400">
          次の復習：<span className="text-gray-600">{formatTime(nextReviewTime)}</span>
        </p>
      )}

      <button
        onClick={handleReset}
        className="mt-4 text-xs text-gray-300 hover:text-gray-500 transition-colors underline underline-offset-2"
      >
        もう一度練習する
      </button>
    </div>
  )
}
