import { useMemo, useState } from 'react'

const initialForm = { name: '', dob: '', tob: '', pob: '' }
const planets = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu']

const cheiroValues = {
  a: 1, i: 1, j: 1, q: 1, y: 1,
  b: 2, k: 2, r: 2,
  c: 3, g: 3, l: 3, s: 3,
  d: 4, m: 4, t: 4,
  e: 5, h: 5, n: 5, x: 5,
  u: 6, v: 6, w: 6,
  o: 7, z: 7,
  f: 8, p: 8
}

function reduceNumber(value) {
  let total = Number(value) || 0
  while (total > 9) {
    total = String(total).split('').reduce((sum, digit) => sum + Number(digit), 0)
  }
  return total
}

function getNumbers({ name, dob }) {
  if (!dob) return { mulank: 0, bhagyank: 0, namank: 0 }

  const date = new Date(`${dob}T00:00:00`)
  const digits = dob.replace(/\D/g, '')
  const nameTotal = name
    .toLowerCase()
    .replace(/[^a-z]/g, '')
    .split('')
    .reduce((sum, letter) => sum + (cheiroValues[letter] || 0), 0)

  return {
    mulank: reduceNumber(date.getDate()),
    bhagyank: reduceNumber(digits),
    namank: reduceNumber(nameTotal)
  }
}

async function fetchReading(payload) {
  const response = await fetch('/api/reading', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'Unable to generate your reading.')
  return data.reading
}

function TextBlock({ title, children }) {
  if (!children) return null
  return (
    <section className="panel">
      <h3>{title}</h3>
      <p>{children}</p>
    </section>
  )
}

function App() {
  const [form, setForm] = useState(initialForm)
  const [reading, setReading] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const numbers = useMemo(() => getNumbers(form), [form])
  const canSubmit = form.name && form.dob && form.tob && form.pob && !loading

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!canSubmit) {
      setError('Please fill in all birth details before generating the reading.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const result = await fetchReading({ ...form, ...numbers })
      setReading(result)
      requestAnimationFrame(() => {
        document.getElementById('reading-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="app-shell">
      <div className="starfield" aria-hidden="true" />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Vedic Astrology and Numerology</p>
          <h1>Jyotish Kundali</h1>
          <p className="lede">
            Enter your birth details to receive a personalized kundali reading with sacred numbers,
            planetary placements, life themes, lucky elements, and remedies.
          </p>
        </div>

        <form className="birth-form" onSubmit={handleSubmit}>
          <label>
            <span>Full name</span>
            <input name="name" value={form.name} onChange={updateField} placeholder="Priya Sharma" autoComplete="name" />
          </label>

          <div className="field-grid">
            <label>
              <span>Date of birth</span>
              <input name="dob" type="date" value={form.dob} onChange={updateField} />
            </label>
            <label>
              <span>Time of birth</span>
              <input name="tob" type="time" value={form.tob} onChange={updateField} />
            </label>
          </div>

          <label>
            <span>Place of birth</span>
            <input name="pob" value={form.pob} onChange={updateField} placeholder="Mumbai, Maharashtra, India" />
          </label>

          <div className="number-strip" aria-label="Calculated numerology">
            <strong>Mulank {numbers.mulank || '-'}</strong>
            <strong>Bhagyank {numbers.bhagyank || '-'}</strong>
            <strong>Namank {numbers.namank || '-'}</strong>
          </div>

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={!canSubmit}>
            {loading ? 'Reading the chart...' : 'Reveal my kundali'}
          </button>
        </form>
      </section>

      {reading && (
        <section className="results" id="reading-results">
          <div className="result-header">
            <p className="eyebrow">Personalized Reading</p>
            <h2>{form.name}</h2>
            <p>
              {reading.sunSign || 'Sun'} Sun | {reading.moonSign || 'Moon'} Moon | {reading.ascendant || 'Ascendant'} Rising
            </p>
          </div>

          <div className="overview-grid">
            <article>
              <span>Nakshatra</span>
              <strong>{reading.nakshatra || 'Not provided'}</strong>
              <p>{reading.nakshatraPada ? `${reading.nakshatraPada} pada` : reading.nakshatraLord}</p>
            </article>
            <article>
              <span>Ruling Planet</span>
              <strong>{reading.rulingPlanet || 'Not provided'}</strong>
              <p>{reading.dashaInfo}</p>
            </article>
            <article>
              <span>Gemstone</span>
              <strong>{reading.gemstone || 'Not provided'}</strong>
              <p>{reading.gemstoneReason}</p>
            </article>
          </div>

          <div className="planet-grid">
            {(reading.planets?.length ? reading.planets : planets.map((planet) => ({ planet }))).map((planet) => (
              <article key={planet.planet}>
                <span>{planet.planet}</span>
                <strong>{planet.sign || 'Sign pending'}</strong>
                <p>
                  {planet.house ? `House ${planet.house}` : 'House pending'}
                  {planet.degree ? ` | ${planet.degree}` : ''}
                </p>
                {planet.effect && <small>{planet.effect}</small>}
              </article>
            ))}
          </div>

          <div className="content-grid">
            <TextBlock title="Mulank">{reading.mulankMeaning}</TextBlock>
            <TextBlock title="Bhagyank">{reading.bhagyankMeaning}</TextBlock>
            <TextBlock title="Namank">{reading.namankMeaning}</TextBlock>
            <TextBlock title="Love">{reading.loveLine}</TextBlock>
            <TextBlock title="Career">{reading.careerLine}</TextBlock>
            <TextBlock title="Health">{reading.healthLine}</TextBlock>
            <TextBlock title="Spiritual Path">{reading.spiritualLine}</TextBlock>
            <TextBlock title="Current Year">{reading.currentYearReading}</TextBlock>
          </div>

          <section className="panel wide">
            <h3>Lucky Elements and Remedies</h3>
            <div className="remedy-grid">
              <p><strong>Numbers:</strong> {reading.luckyNumbers?.join(', ') || 'Not provided'}</p>
              <p><strong>Colors:</strong> {reading.luckyColors?.join(', ') || 'Not provided'}</p>
              <p><strong>Days:</strong> {reading.luckyDays?.join(', ') || 'Not provided'}</p>
              <p><strong>Mantra:</strong> {reading.mantra || 'Not provided'}</p>
            </div>
            {reading.remedies?.length > 0 && (
              <ul>
                {reading.remedies.map((remedy) => (
                  <li key={remedy}>{remedy}</li>
                ))}
              </ul>
            )}
          </section>
        </section>
      )}
    </main>
  )
}

export default App
