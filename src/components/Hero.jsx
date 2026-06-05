import { useState } from 'react'
import '../styles/Hero.css'
import Img from '../assets/smile.png'

const stripItems = [
  'Our inaugural launch benefit',
  'Free teeth scan worth ₹500',
  'Free orthodontic consultation worth ₹1500',
  'Our inaugural launch benefit',
  'Free teeth scan worth ₹500',
  'Free orthodontic consultation worth ₹1500',
  'Our inaugural launch benefit',
  'Free teeth scan worth ₹500',
]

export default function Hero() {
  const [hasGap, setHasGap] = useState(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    setSubmitted(true)
  }

  return (
    <section className="hero">
      {/* Announcement bar */}
      

      {/* Navbar */}
      <nav className="hero__nav">
        <div className="hero__logo">whistle<span>.</span></div>
        <button className="hero__nav-cta">Book a Free Scan</button>
      </nav>

<div className="hero__announcement">
        Starting at <s>Rs 69,999</s>&nbsp;
        <strong>Rs 47,999</strong>
        &nbsp;— Hurry! Offer ends soon.
      </div>
      {/* Main hero */}
      <div className="hero__main">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Limited Time Offer
          </div>

          <h1 className="hero__title">
            Invisible Aligners<br />
            for a <em>dream smile</em>
          </h1>
          <p className="hero__subtitle">
            Book a Scan and avail a free Orthodontist Consult worth <strong>₹1500</strong>
          </p>

          {submitted ? (
            <div style={{
              background: 'linear-gradient(135deg, #f5f3ff, #ede9fe)',
              border: '1.5px solid var(--color-primary-light)',
              borderRadius: 'var(--radius-lg)',
              padding: '28px 24px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🎉</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '6px' }}>
                You're all set, {name.split(' ')[0]}!
              </div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                Our team will call you at +91 {phone} to schedule your free scan.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <label className="hero__form-label">
                Do you have Teeth Gaps or Crooked Teeth?
              </label>
              <div className="hero__radio-group">
                <label className="hero__radio">
                  <input
                    type="radio"
                    name="gap"
                    value="yes"
                    checked={hasGap === 'yes'}
                    onChange={() => setHasGap('yes')}
                  />
                  Yes
                </label>
                <label className="hero__radio">
                  <input
                    type="radio"
                    name="gap"
                    value="no"
                    checked={hasGap === 'no'}
                    onChange={() => setHasGap('no')}
                  />
                  No
                </label>
              </div>

              <div className="hero__input-row">
                <input
                  className="hero__input"
                  type="text"
                  placeholder="Full Name*"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <div className="hero__phone-wrap">
                  <span className="hero__phone-prefix">+91</span>
                  <input
                    type="tel"
                    placeholder="Mobile number*"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="hero__submit">
                Book a Free Scan
              </button>
              <p className="hero__consent">
                I hereby consent to receive calls / messages from Whistle and its partners and override DND settings.
              </p>
            </form>
          )}
        </div>

        {/* Hero image */}
        <div className="hero__image-col">
          <img
            src={Img}
            alt="Happy smile transformation"
          />
          <div className="hero__image-overlay" />
        </div>
      </div>

      {/* Clinic banner */}
      <div className="hero__clinic-banner">
        <p className="hero__clinic-text">
          Book a <strong>Free 3D Teeth Scan</strong> and Orthodontist Consult in a{' '}
          <strong>Clove Dental Clinic</strong> near you.
        </p>
        <button className="hero__clinic-btn">Find Clinic →</button>
      </div>

      {/* Scrolling strip */}
      <div className="hero__strip">
        <div className="hero__strip-inner">
          {[...stripItems, ...stripItems].map((item, i) => (
            <span key={i} className="hero__strip-item">{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
