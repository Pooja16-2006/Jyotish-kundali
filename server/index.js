import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import { CohereClient } from 'cohere-ai'
import { readingPrompt } from './prompt.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 8080
const MODEL = process.env.COHERE_MODEL || 'command-r-plus-08-2024'

app.use(cors())
app.use(express.json())

// Serve React frontend
app.use(express.static(path.join(__dirname, 'public')))

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', ai: 'Cohere', model: MODEL })
})

// Main astrology reading endpoint
app.post('/api/reading', async (req, res) => {
  const { name, dob, tob, pob, mulank, bhagyank, namank } = req.body

  if (!name || !dob || !tob || !pob) {
    return res.status(400).json({ error: 'All fields are required.' })
  }

  if (!process.env.COHERE_API_KEY) {
    return res.status(500).json({
      error: 'API key not configured. Add COHERE_API_KEY to your .env file.'
    })
  }

  const year = new Date(dob).getFullYear()
  const prompt = readingPrompt({ name, dob, tob, pob, mulank, bhagyank, namank, year })

  try {
    const cohere = new CohereClient({ token: process.env.COHERE_API_KEY })

    const response = await cohere.chat({
      model: MODEL,
      message: prompt,
      maxTokens: 2000,
      temperature: 0.7,
      preamble: 'You are an expert Vedic astrologer. Always respond with valid JSON only — no markdown, no explanation, just the raw JSON object.'
    })

    const raw = response.text || ''

    let parsed
    try {
      parsed = JSON.parse(raw.replace(/```json|```/g, '').trim())
    } catch {
      const match = raw.match(/\{[\s\S]*\}/)
      if (!match) return res.status(500).json({ error: 'Failed to parse astrology reading.' })
      parsed = JSON.parse(match[0])
    }

    res.json({ reading: parsed })

  } catch (err) {
    console.error('Cohere error:', err)
    const message = err.message || ''

    if (message.includes('401') || message.includes('unauthorized')) {
      return res.status(401).json({
        error: 'Invalid Cohere API key. Check COHERE_API_KEY in your .env file.'
      })
    }
    if (message.includes('429') || message.includes('rate limit')) {
      return res.status(429).json({
        error: 'Rate limit hit. Wait a moment and try again.'
      })
    }

    res.status(500).json({ error: message || 'Something went wrong. Please try again.' })
  }
})

// Catch-all — serve React for any non-API route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.listen(PORT, () => {
  console.log(`\n🔭 Jyotish Kundali server running at http://localhost:${PORT}`)
  console.log(`   AI backend : Cohere`)
  console.log(`   Model      : ${MODEL}`)
  console.log(`   API key    : ${process.env.COHERE_API_KEY ? '✓ configured' : '✗ missing — add COHERE_API_KEY to .env'}\n`)
})
