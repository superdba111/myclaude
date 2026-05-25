import { VocabCard } from '../types'
import { useSpeech } from '../hooks/useSpeech'

interface Props {
  card: VocabCard
}

export function CardBack({ card }: Props) {
  const { speak, isSupported } = useSpeech()

  function handleSpeak(e: React.MouseEvent) {
    e.stopPropagation()
    speak(card.japanese)
  }

  return (
    <div className="w-full h-full bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between px-8 py-6 overflow-hidden">
      {/* Translation header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-2xl font-medium text-gray-800">{card.chinese}</p>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className="text-base text-gray-500 font-light">{card.reading}</span>
            <span className="text-gray-200">·</span>
            <span className="text-sm text-gray-400 font-light tracking-wide">{card.romaji}</span>
          </div>
        </div>
        {isSupported && (
          <button
            onClick={handleSpeak}
            className="flex-shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full border border-gray-200 text-gray-400 text-xs hover:border-gray-300 hover:text-gray-600 transition-colors"
            title="発音を聞く"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.617.784L4.846 14H2a1 1 0 01-1-1V7a1 1 0 011-1h2.846l3.537-2.784a1 1 0 011 .076zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-gray-100 my-2" />

      {/* Examples */}
      <div className="flex flex-col gap-2.5 overflow-auto">
        {card.examples.map((ex, i) => (
          <div key={i} className="flex flex-col gap-0.5">
            <p className="text-sm text-gray-700">{ex.japanese}</p>
            <p className="text-xs text-gray-400">{ex.reading}</p>
            <p className="text-xs text-gray-500 font-medium">{ex.chinese}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
