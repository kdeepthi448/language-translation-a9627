/**
 * NLP utilities: tokenization, stopword removal, TF-IDF, cosine similarity.
 * Pure TypeScript — no external dependencies.
 */

const STOPWORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'may', 'might', 'shall', 'can', 'need', 'ought', 'used',
  'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from', 'as',
  'into', 'through', 'during', 'before', 'after', 'above', 'below',
  'between', 'each', 'more', 'most', 'other', 'some', 'such', 'no',
  'nor', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very',
  'just', 'but', 'if', 'or', 'because', 'while', 'although', 'when',
  'where', 'how', 'what', 'which', 'who', 'whom', 'this', 'that',
  'these', 'those', 'i', 'me', 'my', 'we', 'our', 'you', 'your',
  'he', 'him', 'his', 'she', 'her', 'it', 'its', 'they', 'them',
  'their', 'there', 'about', 'up', 'out', 'then', 'also', 'and',
  'like', 'get', 'use', 'make', 'one', 'two', 'all', 'any', 'both',
  'do', 'go', 'work', 'say', 'see', 'come', 'take', 'know', 'give',
])

/**
 * Normalize a word to its approximate root by stripping common suffixes.
 * Simplified stemmer — handles plurals, -ing, -ed, -ly, -tion endings.
 */
function stem(word: string): string {
  if (word.length < 4) return word
  if (word.endsWith('ies') && word.length > 4) return word.slice(0, -3) + 'y'
  if (word.endsWith('tion') && word.length > 5) return word.slice(0, -3)
  if (word.endsWith('ing') && word.length > 5) return word.slice(0, -3)
  if (word.endsWith('ed') && word.length > 4) return word.slice(0, -2)
  if (word.endsWith('ly') && word.length > 4) return word.slice(0, -2)
  if (word.endsWith('es') && word.length > 4) return word.slice(0, -2)
  if (word.endsWith('s') && !word.endsWith('ss') && word.length > 3) return word.slice(0, -1)
  return word
}

/**
 * Tokenize, clean, remove stopwords, and stem a text string.
 * Steps: lowercase → strip punctuation → split → filter stopwords → stem
 */
export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1)
    .map(stem)
    .filter((t) => t.length > 1 && !STOPWORDS.has(t))
}

function computeTF(tokens: string[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const token of tokens) {
    counts.set(token, (counts.get(token) ?? 0) + 1)
  }
  const total = tokens.length || 1
  const tf = new Map<string, number>()
  counts.forEach((count, term) => tf.set(term, count / total))
  return tf
}

export interface TFIDFIndex {
  vocabulary: string[]
  idf: Map<string, number>
  vectors: number[][]
}

/**
 * Build a TF-IDF index from a corpus of tokenized documents.
 * Uses smoothed IDF: log((N+1)/(df+1)) + 1
 */
export function buildTFIDF(corpus: string[][]): TFIDFIndex {
  const N = corpus.length
  const dfMap = new Map<string, number>()

  for (const doc of corpus) {
    const unique = new Set(doc)
    for (const term of unique) {
      dfMap.set(term, (dfMap.get(term) ?? 0) + 1)
    }
  }

  const vocabulary = Array.from(dfMap.keys())
  const idf = new Map<string, number>()
  for (const [term, df] of dfMap) {
    idf.set(term, Math.log((N + 1) / (df + 1)) + 1)
  }

  const vectors = corpus.map((doc) => {
    const tf = computeTF(doc)
    return vocabulary.map((term) => (tf.get(term) ?? 0) * (idf.get(term) ?? 0))
  })

  return { vocabulary, idf, vectors }
}

/**
 * Compute the TF-IDF vector for a query against an existing index.
 */
export function vectorize(
  tokens: string[],
  vocabulary: string[],
  idf: Map<string, number>,
): number[] {
  const tf = computeTF(tokens)
  return vocabulary.map((term) => (tf.get(term) ?? 0) * (idf.get(term) ?? 0))
}

/**
 * Compute cosine similarity between two vectors.
 * Returns 0 if either vector is zero-length.
 */
export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0
  let normA = 0
  let normB = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    normA += a[i] * a[i]
    normB += b[i] * b[i]
  }
  if (normA === 0 || normB === 0) return 0
  return dot / (Math.sqrt(normA) * Math.sqrt(normB))
}
