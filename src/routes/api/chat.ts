import { createFileRoute } from '@tanstack/react-router'
import { FAQS } from '../../data/faqs'
import {
  tokenize,
  buildTFIDF,
  vectorize,
  cosineSimilarity,
} from '../../lib/nlp'

// Pre-compute TF-IDF index at module load time (once per server boot).
// Each FAQ is indexed by its question + first 120 chars of its answer.
const faqTokens = FAQS.map((faq) =>
  tokenize(faq.question + ' ' + faq.answer.slice(0, 120)),
)
const { vocabulary, idf, vectors } = buildTFIDF(faqTokens)

const SIMILARITY_THRESHOLD = 0.08

const FALLBACK_ANSWER =
  "I'm not sure about that. Try asking about LinguaFlow's supported languages, translation features, accuracy, privacy, keyboard shortcuts, or how to use the app."

export const Route = createFileRoute('/api/chat')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json().catch(() => null)
        if (!body || typeof body.message !== 'string' || !body.message.trim()) {
          return Response.json({ error: 'Missing message' }, { status: 400 })
        }

        const queryTokens = tokenize(body.message)
        const queryVector = vectorize(queryTokens, vocabulary, idf)

        let bestScore = -1
        let bestIndex = -1

        for (let i = 0; i < vectors.length; i++) {
          const score = cosineSimilarity(queryVector, vectors[i])
          if (score > bestScore) {
            bestScore = score
            bestIndex = i
          }
        }

        if (bestScore < SIMILARITY_THRESHOLD || bestIndex === -1) {
          return Response.json({
            answer: FALLBACK_ANSWER,
            matchedQuestion: null,
            score: bestScore,
          })
        }

        const matched = FAQS[bestIndex]
        return Response.json({
          answer: matched.answer,
          matchedQuestion: matched.question,
          score: bestScore,
          category: matched.category,
        })
      },
    },
  },
})
