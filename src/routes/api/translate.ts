import { createFileRoute } from '@tanstack/react-router'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic()

export const Route = createFileRoute('/api/translate')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { text, sourceLang, targetLang } = await request.json()

        if (!text || !targetLang) {
          return Response.json({ error: 'Missing required fields' }, { status: 400 })
        }

        const sourceDesc =
          sourceLang === 'auto' ? 'the detected language' : sourceLang

        const prompt = `Translate the following text from ${sourceDesc} to ${targetLang}. Return ONLY the translated text with no explanation, no preamble, and no quotation marks.\n\nText to translate:\n${text}`

        try {
          const message = await anthropic.messages.create({
            model: 'claude-haiku-4-5',
            max_tokens: 2048,
            messages: [{ role: 'user', content: prompt }],
          })

          const translated =
            message.content[0].type === 'text' ? message.content[0].text.trim() : ''

          return Response.json({ translated })
        } catch (err) {
          console.error('Translation error:', err)
          return Response.json({ error: 'Translation failed' }, { status: 500 })
        }
      },
    },
  },
})
