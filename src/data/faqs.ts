export interface FAQ {
  id: number
  question: string
  answer: string
  category: string
}

export const FAQS: FAQ[] = [
  {
    id: 1,
    question: 'What is LinguaFlow?',
    answer:
      'LinguaFlow is an AI-powered translation tool that supports over 50 languages. It uses advanced language models to provide accurate, natural-sounding translations for any text content.',
    category: 'general',
  },
  {
    id: 2,
    question: 'How many languages does LinguaFlow support?',
    answer:
      'LinguaFlow supports 50+ languages including Spanish, French, German, Chinese (Simplified and Traditional), Japanese, Korean, Arabic, Hindi, Portuguese, Russian, Italian, Dutch, Polish, Vietnamese, and many more.',
    category: 'general',
  },
  {
    id: 3,
    question: 'What AI model powers LinguaFlow translations?',
    answer:
      'LinguaFlow is powered by Claude, Anthropic\'s advanced AI model — specifically claude-haiku-4-5, which is optimized for fast and efficient translation tasks.',
    category: 'technology',
  },
  {
    id: 4,
    question: 'Is there a character limit for translations?',
    answer:
      'Yes, LinguaFlow supports up to 5,000 characters per translation request. A live character counter in the input area shows how many characters you have used versus the maximum allowed.',
    category: 'usage',
  },
  {
    id: 5,
    question: 'How does auto-detect language work?',
    answer:
      'When you select Auto-detect as the source language, the AI automatically identifies the language of your input text and translates it into your chosen target language, without any manual selection needed.',
    category: 'features',
  },
  {
    id: 6,
    question: 'Can I listen to the translated text with text-to-speech?',
    answer:
      'Yes! LinguaFlow includes text-to-speech (TTS) functionality. Click the speaker icon next to either the source or translation panel to have the text read aloud using your browser\'s built-in speech synthesis.',
    category: 'features',
  },
  {
    id: 7,
    question: 'How do I copy the translation output?',
    answer:
      'Click the copy icon in the translation panel header, or the "Copy translation" button at the bottom of the output panel. A checkmark confirms the text has been copied to your clipboard.',
    category: 'usage',
  },
  {
    id: 8,
    question: 'How do I swap the source and target languages?',
    answer:
      'Click the double-arrow button between the two language selectors to instantly swap them. Note that swapping is disabled when the source language is set to Auto-detect.',
    category: 'usage',
  },
  {
    id: 9,
    question: 'What keyboard shortcuts does LinguaFlow support?',
    answer:
      'Press Ctrl+Enter (or Cmd+Enter on Mac) while the source text area is focused to immediately trigger a translation, without needing to click the Translate button.',
    category: 'usage',
  },
  {
    id: 10,
    question: 'How accurate are LinguaFlow translations?',
    answer:
      'LinguaFlow uses state-of-the-art AI to deliver high-quality translations that understand context and nuance. For critical use cases such as legal, medical, or financial content, professional human review is always recommended.',
    category: 'quality',
  },
  {
    id: 11,
    question: 'Is LinguaFlow free to use?',
    answer:
      'LinguaFlow is available as a web application. Costs depend on your deployment and usage plan — it is powered by Netlify AI Gateway which handles API key management automatically.',
    category: 'pricing',
  },
  {
    id: 12,
    question: 'Is my translation data stored or saved anywhere?',
    answer:
      'No. LinguaFlow processes translations in real-time without persisting your text. Your input is sent to the AI model for processing and is not logged, stored, or retained after the response is returned.',
    category: 'privacy',
  },
  {
    id: 13,
    question: 'Can I use LinguaFlow on mobile devices?',
    answer:
      'Yes, LinguaFlow is fully responsive and works on mobile browsers. On smaller screens, the translation panels stack vertically so you can easily type and read translations on your phone or tablet.',
    category: 'usage',
  },
  {
    id: 14,
    question: 'Does LinguaFlow support right-to-left languages like Arabic and Hebrew?',
    answer:
      'Yes, LinguaFlow supports right-to-left (RTL) languages including Arabic, Hebrew, Persian, and Urdu. The AI generates correct output for these languages and the translation text renders properly in the browser.',
    category: 'features',
  },
  {
    id: 15,
    question: 'How fast is LinguaFlow?',
    answer:
      'Translations are typically returned within a few seconds. The claude-haiku model is specifically chosen for its speed, making LinguaFlow one of the faster AI-powered translation tools available.',
    category: 'performance',
  },
  {
    id: 16,
    question: 'Can LinguaFlow translate entire documents or long texts?',
    answer:
      'LinguaFlow supports up to 5,000 characters at a time. For long documents, break the content into sections and translate each one. There is no limit on the number of translation requests you can make.',
    category: 'usage',
  },
  {
    id: 17,
    question: 'How does LinguaFlow compare to Google Translate?',
    answer:
      'LinguaFlow uses Claude AI, which excels at understanding context, tone, and idiomatic expressions. It often produces more natural-sounding translations for complex or nuanced text compared to rule-based and statistical systems.',
    category: 'general',
  },
  {
    id: 18,
    question: 'Can LinguaFlow handle technical, medical, or legal content?',
    answer:
      'Yes, Claude has broad knowledge and can translate specialized content including technical documentation, medical text, and legal language. Always have a domain expert review critical translations before use.',
    category: 'quality',
  },
  {
    id: 19,
    question: 'What technology is LinguaFlow built with?',
    answer:
      'LinguaFlow is built with TanStack Start (React SSR framework), TypeScript, and Tailwind CSS v4. It is deployed on Netlify and uses the Anthropic Claude API through Netlify AI Gateway for translations.',
    category: 'technology',
  },
  {
    id: 20,
    question: 'How do I add new languages to LinguaFlow?',
    answer:
      'Edit the LANGUAGES array in src/components/Translator.tsx. Each language entry needs a code (the English language name passed to Claude), a label for display, and a flag emoji.',
    category: 'development',
  },
  {
    id: 21,
    question: 'Does LinguaFlow work offline?',
    answer:
      'No, LinguaFlow requires an internet connection because translations are processed server-side by the Claude AI model. There is no offline or local translation mode.',
    category: 'usage',
  },
  {
    id: 22,
    question: 'Can I translate text that contains emojis or special characters?',
    answer:
      'Yes, LinguaFlow handles Unicode content including emojis, accented characters, non-Latin scripts, and special symbols. The AI preserves formatting and special characters in the translation output.',
    category: 'features',
  },
  {
    id: 23,
    question: 'What happens if the translation fails or returns an error?',
    answer:
      'If a translation fails, LinguaFlow shows a clear error message in the output panel. Common causes include network issues or the AI service being temporarily unavailable. Simply try again after a moment.',
    category: 'usage',
  },
  {
    id: 24,
    question: 'Is LinguaFlow open source?',
    answer:
      'LinguaFlow is built on open-source technologies including TanStack Start and is deployed on Netlify. Whether the LinguaFlow source code itself is public depends on the deployment configuration.',
    category: 'general',
  },
]
