import { useCallback } from 'react'

export function useSpeech() {
  const isSupported = 'speechSynthesis' in window

  const speak = useCallback((text: string) => {
    if (!isSupported) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'ja-JP'
    utterance.rate = 0.85
    utterance.pitch = 1.0
    // Short delay to let cancel() settle in Chromium-based browsers
    setTimeout(() => {
      window.speechSynthesis.speak(utterance)
    }, 50)
  }, [isSupported])

  return { speak, isSupported }
}
