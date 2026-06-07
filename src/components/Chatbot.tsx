import { useState, useRef, useEffect } from 'react'
import { Link } from '@tanstack/react-router'
import {
  Send,
  Bot,
  Loader2,
  Languages,
  ArrowLeft,
  MessageCircle,
  RotateCcw,
} from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'bot'
  content: string
  matchedQuestion?: string | null
}

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  role: 'bot',
  content:
    "Hello! I'm the LinguaFlow FAQ assistant. Ask me anything about supported languages, translation features, accuracy, privacy, or how to use the app.",
}

const SUGGESTED_QUESTIONS = [
  'How many languages do you support?',
  'Is there a character limit?',
  'How does auto-detect work?',
  'Is my translation data private?',
  'What keyboard shortcuts are available?',
  'How accurate are the translations?',
]

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const sendMessage = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      })
      const data = await res.json()
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: 'bot',
          content: data.answer ?? "Sorry, I couldn't find an answer to that.",
          matchedQuestion: data.matchedQuestion,
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: 'bot',
          content: 'Something went wrong. Please try again.',
        },
      ])
    } finally {
      setIsLoading(false)
      setTimeout(() => inputRef.current?.focus(), 0)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE])
    setInput('')
    inputRef.current?.focus()
  }

  const showSuggestions = messages.length === 1

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
      {/* Header */}
      <header className="pt-10 pb-6 text-center px-4">
        <div className="inline-flex items-center gap-3 mb-3">
          <div className="p-2.5 bg-indigo-600 rounded-xl shadow-lg">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            FAQ Assistant
          </h1>
        </div>
        <p className="text-slate-500 text-sm">
          Ask anything about LinguaFlow — powered by NLP cosine similarity
        </p>
      </header>

      {/* Chat container */}
      <main className="flex-1 flex items-start justify-center px-4 pb-8">
        <div className="w-full max-w-2xl flex flex-col gap-3">
          {/* Nav bar */}
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-indigo-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Translator
            </Link>
            <button
              onClick={handleReset}
              title="Reset conversation"
              className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-indigo-600 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* Message list */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[380px] max-h-[480px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {/* Avatar */}
                  <div
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm ${
                      msg.role === 'bot'
                        ? 'bg-indigo-600'
                        : 'bg-slate-500'
                    }`}
                  >
                    {msg.role === 'bot' ? (
                      <Bot className="w-4 h-4" />
                    ) : (
                      'You'
                    )}
                  </div>

                  {/* Bubble */}
                  <div
                    className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-tr-sm'
                        : 'bg-slate-100 text-slate-800 rounded-tl-sm'
                    }`}
                  >
                    <p>{msg.content}</p>
                    {msg.role === 'bot' && msg.matchedQuestion && (
                      <p className="mt-1.5 text-xs text-slate-400 italic">
                        Matched: "{msg.matchedQuestion}"
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <div className="flex gap-3 flex-row">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shadow-sm">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-slate-100">
                    <Loader2 className="w-4 h-4 text-indigo-500 animate-spin" />
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Suggested questions */}
            {showSuggestions && (
              <div className="px-4 pb-3 border-t border-slate-100 pt-3">
                <p className="text-xs text-slate-400 mb-2 font-medium uppercase tracking-wide">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-xs px-3 py-1.5 rounded-full border border-indigo-200 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 hover:border-indigo-300 transition-all"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="border-t border-slate-100 px-4 py-3">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question about LinguaFlow…"
                  disabled={isLoading}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent disabled:opacity-60 transition-all"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="p-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm active:scale-95"
                  title="Send"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Footer hint */}
          <p className="text-center text-xs text-slate-400">
            Responses are matched from{' '}
            <span className="font-medium text-slate-500">24 FAQs</span> using
            TF-IDF cosine similarity
          </p>
        </div>
      </main>
    </div>
  )
}
