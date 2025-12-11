import { useEffect, useRef, useState } from 'react'
import './App.css'

const heroImage =
  'https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?auto=format&fit=crop&w=1800&q=80'

const transformations = [
  {
    name: 'Alicia — 12 weeks',
    summary: 'Lean recomposition with strength blocks and guided recovery.',
    image: '/Before%20after%201.jpg',
    stats: ' -4.5kg fat • +2.1kg lean • Consistency: 94%',
  },
  {
    name: 'Malik — 16 weeks',
    summary: 'Powerlifting focus with conditioning finishers and mobility resets.',
    image: '/Before%20after%204.png',
    stats: '+40kg total • VO2max +6 • Recovery compliance: 92%',
  },
  {
    name: 'Jas — 10 weeks',
    summary: 'HIIT + strength hybrids with coached nutrition and cold plunge.',
    image: '/Before%20after%203.jpg',
    stats: ' -6.2kg fat • +1.4kg lean • Readiness average: 8.9',
  },
]
const UserIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="7" r="4" />
    <path d="M5.5 21a6.5 6.5 0 0 1 13 0" strokeLinecap="round" />
  </svg>
)

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [navSolid, setNavSolid] = useState(false)
  const [navCtaVisible, setNavCtaVisible] = useState(false)
  const heroRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.2 },
    )

    document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => setNavSolid(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!heroRef.current) return
    const hero = heroRef.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        setNavCtaVisible(!entry.isIntersecting)
      },
      { threshold: 0.4 },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="page">
      <header className={`navbar ${navSolid ? 'solid' : ''}`}>
        <div className="nav-inner">
          <div className="brand" aria-label="Fitness Palace">
            <img src="/logo.png" alt="Fitness Palace logo" className="brand-mark" />
          </div>
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#programs" onClick={closeMenu}>
              Transformations
            </a>
            <a href="#experience" onClick={closeMenu}>
              Contact
            </a>
            <a href="#locations" onClick={closeMenu}>
              Locations
            </a>
            <a className="btn btn-primary nav-cta-mobile" href="#programs" onClick={closeMenu}>
              Join now
            </a>
          </nav>
          <div className="nav-actions">
            <button className="icon-btn" aria-label="Login">
              <UserIcon />
            </button>
            {navCtaVisible && (
              <a className="btn btn-primary nav-cta" href="#programs">
                Join now
              </a>
            )}
            <button
              className="nav-toggle"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section
          className="hero"
          id="home"
          ref={heroRef}
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(17,17,17,0.2) 0%, rgba(17,17,17,0.8) 100%), url(${heroImage})`,
          }}
        >
          <div className="container">
            <div className="hero-content" data-animate>
              <img src="/logo.png" alt="Fitness Palace logo" className="hero-logo" />
              <h1 className="hero-title">Come, Train, Transform</h1>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#programs">
                  Join now!
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section dark" id="programs">
          <div className="container programs-head centered" data-animate>
            <div>
              <p className="eyebrow">Transformations</p>
              <h2 className="section-title">Before &amp; After</h2>
            </div>
          </div>
          <div className="container transform-grid is-visible" data-animate>
            {transformations.map((item) => (
              <article className="transform-card" key={item.name}>
                <div className="transform-photos">
                  <figure>
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </figure>
                </div>
                <div className="body">
                  <h3 className="title">{item.name}</h3>
                  <p className="desc">{item.summary}</p>
                  <p className="meta">{item.stats}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section light" id="experience">
          <div className="container contact-grid" data-animate>
            <div className="contact-copy">
              <div className="pattern-divider">
                <span className="line" />
                <span className="dot" />
                <span className="dot" />
                <span className="line" />
              </div>
              <p className="eyebrow" style={{ color: 'var(--text-primary)' }}>
                Contact Us
              </p>
              <h2 className="section-title">Let&apos;s talk training</h2>
              <p className="section-lead">
                Questions about memberships, coaching, or recovery? Send us a note and our team will
                get back fast.
              </p>
              <div className="contact-details">
                <div>
                  <strong>Email</strong>
                  <div>hello@fitnesspalace.com</div>
                </div>
                <div>
                  <strong>Phone</strong>
                  <div>+60 12 345 6789</div>
                </div>
                <div>
                  <strong>Location</strong>
                  <div>Downtown KL • Bukit Jalil</div>
                </div>
              </div>
            </div>
            <form className="contact-form">
              <div className="form-row">
                <input type="text" name="name" placeholder="Name" required />
                <input type="email" name="email" placeholder="Email" required />
              </div>
              <div className="form-row">
                <input type="tel" name="phone" placeholder="Phone (optional)" />
              </div>
              <div className="form-row">
                <textarea name="message" placeholder="How can we help?" rows={4} required />
              </div>
              <button type="submit" className="btn btn-primary form-submit">
                Send message
              </button>
            </form>
          </div>
        </section>

        <section className="section dark" id="locations">
          <div className="container locations-hero" data-animate>
            <p className="eyebrow">Locations</p>
            <h2 className="section-title">Find us on the map</h2>
            <p className="section-lead locations-desc">
              Lot 1984, First Floor, Block 1, LLD, Jln Taman King Lee, 98000 Miri, Sarawak
            </p>
          </div>
          <div className="map-embed">
            <iframe
              title="Fitness Palace Locations"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.004709598957!2d101.70675847668616!3d3.157810953109054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc48210b438ef1%3A0x5fe63c19e78146ee!2sPavilion%20Kuala%20Lumpur!5e0!3m2!1sen!2smy!4v1733840000000!5m2!1sen!2smy"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container" data-animate>
          <div className="footer-grid">
            <div>
              <div className="brand">
                Fitness <span>Palace</span>
              </div>
              <p className="section-lead" style={{ color: '#c3c3c3' }}>
                Energetic, bold, modern. We build spaces for movement, power, and recovery.
              </p>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li>
                  <a href="#programs">Programs</a>
                </li>
                <li>
                  <a href="#experience">Experience</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Visit</h4>
              <ul>
                <li>
                  <a href="#locations">Locations</a>
                </li>
                <li>
                  <a href="#home">Virtual tour</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Connect</h4>
              <ul>
                <li>
                  <a href="mailto:hello@fitnesspalace.com">hello@fitnesspalace.com</a>
                </li>
                <li>
                  <a href="tel:+60123456789">+60 12 345 6789</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-note">© 2025 Fitness Palace. Built to move.</div>
        </div>
      </footer>
    </div>
  )
}

export default App
