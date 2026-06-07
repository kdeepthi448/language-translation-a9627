import { useState, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { Copy, Check, Volume2, ArrowLeftRight, Loader2, Languages, MessageCircle } from 'lucide-react'

const LANGUAGES = [
  { code: 'auto', label: 'Auto-detect', flag: '🌐' },
  { code: 'Afrikaans', label: 'Afrikaans', flag: '🇿🇦' },
  { code: 'Arabic', label: 'Arabic', flag: '🇸🇦' },
  { code: 'Bengali', label: 'Bengali', flag: '🇧🇩' },
  { code: 'Bulgarian', label: 'Bulgarian', flag: '🇧🇬' },
  { code: 'Catalan', label: 'Catalan', flag: '🏴' },
  { code: 'Chinese (Simplified)', label: 'Chinese (Simplified)', flag: '🇨🇳' },
  { code: 'Chinese (Traditional)', label: 'Chinese (Traditional)', flag: '🇹🇼' },
  { code: 'Croatian', label: 'Croatian', flag: '🇭🇷' },
  { code: 'Czech', label: 'Czech', flag: '🇨🇿' },
  { code: 'Danish', label: 'Danish', flag: '🇩🇰' },
  { code: 'Dutch', label: 'Dutch', flag: '🇳🇱' },
  { code: 'English', label: 'English', flag: '🇬🇧' },
  { code: 'Estonian', label: 'Estonian', flag: '🇪🇪' },
  { code: 'Finnish', label: 'Finnish', flag: '🇫🇮' },
  { code: 'French', label: 'French', flag: '🇫🇷' },
  { code: 'German', label: 'German', flag: '🇩🇪' },
  { code: 'Greek', label: 'Greek', flag: '🇬🇷' },
  { code: 'Gujarati', label: 'Gujarati', flag: '🇮🇳' },
  { code: 'Hebrew', label: 'Hebrew', flag: '🇮🇱' },
  { code: 'Hindi', label: 'Hindi', flag: '🇮🇳' },
  { code: 'Hungarian', label: 'Hungarian', flag: '🇭🇺' },
  { code: 'Indonesian', label: 'Indonesian', flag: '🇮🇩' },
  { code: 'Italian', label: 'Italian', flag: '🇮🇹' },
  { code: 'Japanese', label: 'Japanese', flag: '🇯🇵' },
  { code: 'Korean', label: 'Korean', flag: '🇰🇷' },
  { code: 'Latvian', label: 'Latvian', flag: '🇱🇻' },
  { code: 'Lithuanian', label: 'Lithuanian', flag: '🇱🇹' },
  { code: 'Malay', label: 'Malay', flag: '🇲🇾' },
  { code: 'Marathi', label: 'Marathi', flag: '🇮🇳' },
  { code: 'Norwegian', label: 'Norwegian', flag: '🇳🇴' },
  { code: 'Persian', label: 'Persian', flag: '🇮🇷' },
  { code: 'Polish', label: 'Polish', flag: '🇵🇱' },
  { code: 'Portuguese', label: 'Portuguese', flag: '🇵🇹' },
  { code: 'Romanian', label: 'Romanian', flag: '🇷🇴' },
  { code: 'Russian', label: 'Russian', flag: '🇷🇺' },
  { code: 'Serbian', label: 'Serbian', flag: '🇷🇸' },
  { code: 'Slovak', label: 'Slovak', flag: '🇸🇰' },
  { code: 'Slovenian', label: 'Slovenian', flag: '🇸🇮' },
  { code: 'Spanish', label: 'Spanish', flag: '🇪🇸' },
  { code: 'Swahili', label: 'Swahili', flag: '🇰🇪' },
  { code: 'Swedish', label: 'Swedish', flag: '🇸🇪' },
  { code: 'Tagalog', label: 'Tagalog', flag: '🇵🇭' },
  { code: 'Tamil', label: 'Tamil', flag: '🇮🇳' },
  { code: 'Telugu', label: 'Telugu', flag: '🇮🇳' },
  { code: 'Thai', label: 'Thai', flag: '🇹🇭' },
  { code: 'Turkish', label: 'Turkish', flag: '🇹🇷' },
  { code: 'Ukrainian', label: 'Ukrainian', flag: '🇺🇦' },
  { code: 'Urdu', label: 'Urdu', flag: '🇵🇰' },
  { code: 'Vietnamese', label: 'Vietnamese', flag: '🇻🇳' },
]

const TARGET_LANGUAGES = LANGUAGES.filter((l) => l.code !== 'auto')

export default function Translator() {
  const [sourceText, setSourceText] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [sourceLang, setSourceLang] = useState('auto')
  const [targetLang, setTargetLang] = useState('Spanish')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [charCount, setCharCount] = useState(0)

  const MAX_CHARS = 5000

  const handleSourceChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value.slice(0, MAX_CHARS)
    setSourceText(val)
    setCharCount(val.length)
    if (!val) {
      setTranslatedText('')
      setError('')
    }
  }

  const handleSwapLanguages = () => {
    if (sourceLang === 'auto') return
    const prevSource = sourceLang
    const prevTarget = targetLang
    setSourceLang(prevTarget)
    setTargetLang(prevSource)
    setSourceText(translatedText)
    setCharCount(translatedText.length)
    setTranslatedText('')
  }

  const handleTranslate = async () => {
    if (!sourceText.trim()) return
    setIsLoading(true)
    setError('')
    setTranslatedText('')

    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: sourceText, sourceLang, targetLang }),
      })
      const data = await res.json()
      if (!res.ok || data.error) {
        setError(data.error || 'Translation failed. Please try again.')
      } else {
        setTranslatedText(data.translated)
      }
    } catch {
      setError('Network error. Please check your connection.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = async () => {
    if (!translatedText) return
    await navigator.clipboard.writeText(translatedText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSpeak = (text: string, lang: string) => {
    if (!text || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    const voices = window.speechSynthesis.getVoices()
    const match = voices.find((v) =>
      v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()),
    )
    if (match) utterance.voice = match
    window.speechSynthesis.speak(utterance)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      handleTranslate()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
      {/* Header */}
      <header className="pt-10 pb-6 text-center px-4">
        <div className="inline-flex items-center gap-3 mb-3">
          <div className="p-2.5 bg-indigo-600 rounded-xl shadow-lg">
            <Languages className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            LinguaFlow
          </h1>
        </div>
        <p className="text-slate-500 text-sm">
          AI-powered translation across 50+ languages
        </p>
        <div className="mt-4">
          <Link
            to="/chat"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 text-sm font-medium hover:bg-indigo-100 hover:border-indigo-300 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            FAQ Assistant
          </Link>
        </div>
      </header>

      {/* Main card */}
      <main className="flex-1 flex items-start justify-center px-4 pb-12">
        <div className="w-full max-w-4xl">
          {/* Language selector bar */}
          <div className="flex items-center gap-3 mb-3">
            {/* Source language */}
            <div className="flex-1">
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Swap button */}
            <button
              onClick={handleSwapLanguages}
              disabled={sourceLang === 'auto'}
              title="Swap languages"
              className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-indigo-600 hover:border-indigo-300 hover:shadow-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>

            {/* Target language */}
            <div className="flex-1">
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
              >
                {TARGET_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Translation panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Source panel */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100 bg-slate-50/60">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Source text
                </span>
                <button
                  onClick={() => handleSpeak(sourceText, sourceLang)}
                  disabled={!sourceText}
                  title="Listen"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                value={sourceText}
                onChange={handleSourceChange}
                onKeyDown={handleKeyDown}
                placeholder="Enter text to translate…"
                className="flex-1 w-full p-4 text-slate-800 text-base resize-none focus:outline-none min-h-[220px] placeholder:text-slate-300"
              />
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-slate-100">
                <span className="text-xs text-slate-400">
                  {charCount}/{MAX_CHARS}
                </span>
                <button
                  onClick={handleTranslate}
                  disabled={!sourceText.trim() || isLoading}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md active:scale-95"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Translating…
                    </>
                  ) : (
                    'Translate'
                  )}
                </button>
              </div>
            </div>

            {/* Output panel */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100 bg-slate-50/60">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Translation
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleSpeak(translatedText, targetLang)}
                    disabled={!translatedText}
                    title="Listen"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCopy}
                    disabled={!translatedText}
                    title="Copy translation"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex-1 p-4 min-h-[220px] relative">
                {isLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm">
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                      <span className="text-sm text-slate-500">
                        Translating…
                      </span>
                    </div>
                  </div>
                )}
                {error ? (
                  <p className="text-red-500 text-sm">{error}</p>
                ) : translatedText ? (
                  <p className="text-slate-800 text-base leading-relaxed whitespace-pre-wrap">
                    {translatedText}
                  </p>
                ) : (
                  <p className="text-slate-300 text-base select-none">
                    Translation will appear here…
                  </p>
                )}
              </div>

              {translatedText && (
                <div className="px-4 py-2.5 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-500" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy translation
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 mt-4">
            Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-slate-500">Ctrl</kbd>+<kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-slate-500">Enter</kbd> to translate
          </p>
        </div>
      </main>
    </div>
  )
}
