import { useState, useEffect } from 'react'
import '../styles/Results.css'

// Maps DummyJSON product categories to dental concerns
const CONCERN_MAP = [
  {
    concern: 'Gaps',
    duration: '8 months',
    beforeImg: '/src/assets/1.jpg',
    afterImg:  '/src/assets/2.jpg',
  },
  {
    concern: 'Crooked Teeth',
    duration: '8 months',
    beforeImg: '/src/assets/3.jpg',
    afterImg:  '/src/assets/4.jpg',
  },
  {
    concern: 'Open Bite',
    duration: '8 months',
    beforeImg: '/src/assets/5.jpg',
    afterImg:  '/src/assets/6.jpg',
  },
  {
    concern: 'Protruding Teeth',
    duration: '8 months',
    beforeImg: '/src/assets/7.jpg',
    afterImg:  '/src/assets/8.jpg',
  },
]

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-img" />
      <div className="skeleton-body">
        <div className="skeleton-line skeleton-line--short" />
        <div className="skeleton-line skeleton-line--medium" />
        <div className="skeleton-line skeleton-line--short" />
      </div>
    </div>
  )
}

function ResultCard({ item }) {
  const { concern, duration, beforeImg, afterImg } = item

  return (
    <div className="result-card">
      <div className="result-card__images">
        <div className="result-card__before">
          <img
            src={beforeImg}
            alt={`Before ${concern}`}
          />
          <span className="result-card__label-before">Before</span>
        </div>
        
        <div className="result-card__divider" />
        <div className="result-card__after">
          <img
            src={afterImg}
            alt={`After ${concern}`}
          />
          <span className="result-card__label-after">After</span>
        </div>
      </div>
      <div className="result-card__body">
        <div className="result-card__meta">
          <span className="result-card__concern">Concern</span>
          <span className="result-card__duration">
            🕐 {duration}
          </span>
        </div>
        <div className="result-card__concern-name">{concern}</div>
      </div>
    </div>
  )
}

export default function Results() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchResults = async () => {
    setLoading(true)
    setError(null)
    try {
      // Using DummyJSON — we fetch products but use our own concern labels
      // (Figma content doesn't map to products, so we overlay dental data)
      const res = await fetch('https://dummyjson.com/products?limit=4&select=id,title,category')
      if (!res.ok) throw new Error(`Server returned ${res.status}`)
      const data = await res.json()

      // Merge API data with our dental concern metadata
      const merged = data.products.map((product, i) => ({
        id: product.id,
        ...CONCERN_MAP[i % CONCERN_MAP.length],
      }))
      setResults(merged)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchResults()
  }, [])

  return (
    <section className="results">
      <div className="container">
        <h2 className="section-title">Results You'll Love</h2>
        

        {loading && (
          <div className="results__skeleton-grid">
            {[1, 2, 3, 4].map((n) => <SkeletonCard key={n} />)}
          </div>
        )}

        {error && !loading && (
          <div className="results__error">
            <div className="results__error-icon">😕</div>
            <h3>Couldn't load results</h3>
            <p>{error}</p>
            <button className="results__retry-btn" onClick={fetchResults}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="results__grid">
            {results.map((item) => (
              <ResultCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
