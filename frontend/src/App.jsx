import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    bedrooms: 3,
    bathrooms: 2.5,
    sqft_living: 2000,
    sqft_lot: 5000,
    floors: 2,
    waterfront: 0,
    view: 0,
    condition: 3,
    sqft_above: 1500,
    sqft_basement: 500,
    yr_built: 1990,
    yr_renovated: 0
  })

  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (checked ? 1 : 0) : parseFloat(value)
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setPrediction(null)

    try {
      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error('Prediction failed')
      }

      const data = await response.json()
      setPrediction(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M20 5L5 17V35H15V25H25V35H35V17L20 5Z" fill="url(#gradient)" stroke="white" strokeWidth="2"/>
            <defs>
              <linearGradient id="gradient" x1="5" y1="5" x2="35" y2="35">
                <stop offset="0%" style={{stopColor:'#667eea'}}/>
                <stop offset="100%" style={{stopColor:'#764ba2'}}/>
              </linearGradient>
            </defs>
          </svg>
          <h1>House Price Predictor</h1>
        </div>
        <p className="subtitle">AI-Powered Real Estate Valuation</p>
      </header>

      <main className="main-content">
        <div className="card form-card">
          <h2>Property Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="bedrooms">
                  <span className="label-icon">🛏️</span>
                  Bedrooms
                </label>
                <input
                  type="number"
                  id="bedrooms"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleChange}
                  min="1"
                  max="10"
                  step="1"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="bathrooms">
                  <span className="label-icon">🚿</span>
                  Bathrooms
                </label>
                <input
                  type="number"
                  id="bathrooms"
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleChange}
                  min="1"
                  max="10"
                  step="0.5"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="sqft_living">
                  <span className="label-icon">📐</span>
                  Living Area (sqft)
                </label>
                <input
                  type="number"
                  id="sqft_living"
                  name="sqft_living"
                  value={formData.sqft_living}
                  onChange={handleChange}
                  min="500"
                  max="10000"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="sqft_lot">
                  <span className="label-icon">🏞️</span>
                  Lot Size (sqft)
                </label>
                <input
                  type="number"
                  id="sqft_lot"
                  name="sqft_lot"
                  value={formData.sqft_lot}
                  onChange={handleChange}
                  min="500"
                  max="50000"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="floors">
                  <span className="label-icon">🏢</span>
                  Floors
                </label>
                <input
                  type="number"
                  id="floors"
                  name="floors"
                  value={formData.floors}
                  onChange={handleChange}
                  min="1"
                  max="5"
                  step="0.5"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="condition">
                  <span className="label-icon">⭐</span>
                  Condition (1-5)
                </label>
                <input
                  type="number"
                  id="condition"
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  min="1"
                  max="5"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="sqft_above">
                  <span className="label-icon">⬆️</span>
                  Above Ground (sqft)
                </label>
                <input
                  type="number"
                  id="sqft_above"
                  name="sqft_above"
                  value={formData.sqft_above}
                  onChange={handleChange}
                  min="0"
                  max="10000"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="sqft_basement">
                  <span className="label-icon">⬇️</span>
                  Basement (sqft)
                </label>
                <input
                  type="number"
                  id="sqft_basement"
                  name="sqft_basement"
                  value={formData.sqft_basement}
                  onChange={handleChange}
                  min="0"
                  max="5000"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="yr_built">
                  <span className="label-icon">📅</span>
                  Year Built
                </label>
                <input
                  type="number"
                  id="yr_built"
                  name="yr_built"
                  value={formData.yr_built}
                  onChange={handleChange}
                  min="1800"
                  max="2025"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="yr_renovated">
                  <span className="label-icon">🔨</span>
                  Year Renovated
                </label>
                <input
                  type="number"
                  id="yr_renovated"
                  name="yr_renovated"
                  value={formData.yr_renovated}
                  onChange={handleChange}
                  min="0"
                  max="2025"
                />
                <small>Enter 0 if never renovated</small>
              </div>

              <div className="form-group">
                <label htmlFor="view">
                  <span className="label-icon">👁️</span>
                  View Rating (0-4)
                </label>
                <input
                  type="number"
                  id="view"
                  name="view"
                  value={formData.view}
                  onChange={handleChange}
                  min="0"
                  max="4"
                  required
                />
              </div>

              <div className="form-group checkbox-group">
                <label htmlFor="waterfront">
                  <span className="label-icon">🌊</span>
                  Waterfront Property
                </label>
                <input
                  type="checkbox"
                  id="waterfront"
                  name="waterfront"
                  checked={formData.waterfront === 1}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="btn-predict" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-small"></span>
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <span>Predict Price</span>
                  <span className="btn-icon">💰</span>
                </>
              )}
            </button>
          </form>
        </div>

        {prediction && (
          <div className="card result-card">
            <h2>Predicted Value</h2>
            <div className="result-content">
              <div className="price-display">
                <span className="currency">$</span>
                <span className="price">{prediction.predicted_price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="result-details">
                <div className="detail-item">
                  <span className="detail-label">Model Used</span>
                  <span className="detail-value">{prediction.model_used}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Confidence</span>
                  <span className={`detail-value confidence-badge ${prediction.confidence}`}>
                    {prediction.confidence}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Powered by Machine Learning • XGBoost Model</p>
      </footer>
    </div>
  )
}

export default App
