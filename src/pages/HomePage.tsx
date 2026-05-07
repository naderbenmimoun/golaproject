import { Link } from 'react-router-dom'
import { ArrowRight, Cpu, Zap, Shield, Award } from 'lucide-react'
import GolaLogo from '../components/GolaLogo'
import UniversityCarousel from '../components/UniversityCarousel'
import './HomePage.css'

const stats = [
  { value: '2017', label: 'Founded', icon: <Award size={20} /> },
  { value: '5000+', label: 'PCs Built', icon: <Cpu size={20} /> },
  { value: '50+', label: 'University Partners', icon: <Shield size={20} /> },
  { value: '24/7', label: 'Support', icon: <Zap size={20} /> },
]

const HomePage = () => {
  return (
    <div className="home page-enter">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__bg-circle hero__bg-circle--1" />
          <div className="hero__bg-circle hero__bg-circle--2" />
          <div className="hero__bg-grid" />
        </div>

        <div className="container hero__inner">
          <div className="hero__brand animate-fadeInUp">
            <GolaLogo size={96} />
            <div>
              <h1 className="hero__title">GOLA SERVICES</h1>
              <p className="hero__tagline">Tunisia's Premier PC &amp; Components Retailer</p>
            </div>
          </div>

          <p className="hero__desc animate-fadeInUp delay-2">
            Crafting performance machines since 2017. From budget builds to liquid-cooled
            powerhouses — we engineer the perfect PC for every purpose.
          </p>

          {/* Stats */}
          <div className="hero__stats animate-fadeInUp delay-3">
            {stats.map(s => (
              <div key={s.value} className="hero__stat">
                <span className="hero__stat-icon">{s.icon}</span>
                <span className="hero__stat-value">{s.value}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NAVIGATION CARDS ── */}
      <section className="nav-cards">
        <div className="container nav-cards__inner">
          {/* Custom Build card */}
          <Link to="/custom-build" className="nav-card nav-card--build animate-slideLeft">
            <div className="nav-card__bg" aria-hidden="true">
              <PCSchematicSVG />
            </div>
            <div className="nav-card__content">
              <span className="nav-card__badge">Configure</span>
              <h2 className="nav-card__title">Custom Build</h2>
              <p className="nav-card__desc">
                Choose every component — case, CPU, GPU, RAM and more.
                Our real-time visualizer shows your build taking shape.
              </p>
              <span className="nav-card__cta">
                Start building <ArrowRight size={16} />
              </span>
            </div>
          </Link>

          {/* Prebuilt card */}
          <Link to="/prebuilt" className="nav-card nav-card--prebuilt animate-slideRight">
            <div className="nav-card__bg" aria-hidden="true">
              <PCTowersSVG />
            </div>
            <div className="nav-card__content">
              <span className="nav-card__badge">Ready to ship</span>
              <h2 className="nav-card__title">Prebuilt Systems</h2>
              <p className="nav-card__desc">
                Expertly curated GAMING and HYDRO configurations tested
                and optimised by our engineers — just unbox and play.
              </p>
              <span className="nav-card__cta">
                Browse systems <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ── FEATURES STRIP ── */}
      <section className="features">
        <div className="container features__inner">
          {[
            { icon: '🔧', title: 'Expert Assembly', desc: 'Every PC assembled and stress-tested by certified technicians' },
            { icon: '🛡️', title: 'Warranty Included', desc: 'Full warranty on all builds and components we sell' },
            { icon: '🚚', title: 'Fast Delivery', desc: 'Nationwide delivery across Tunisia within 48 hours' },
            { icon: '💬', title: 'Ongoing Support', desc: 'Tech support available after your purchase, always' },
          ].map((f, i) => (
            <div key={f.title} className={`feature-card animate-fadeInUp delay-${i + 1}`}>
              <span className="feature-card__icon">{f.icon}</span>
              <h3 className="feature-card__title">{f.title}</h3>
              <p className="feature-card__desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── UNIVERSITY CAROUSEL ── */}
      <UniversityCarousel />

      {/* ── CTA BAND ── */}
      <section className="cta-band">
        <div className="container cta-band__inner">
          <div>
            <h2 className="cta-band__title">Ready to build your dream PC?</h2>
            <p className="cta-band__sub">Get started with our interactive configurator or explore our prebuilt range.</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/custom-build" className="btn btn-primary">
              Custom Build <ArrowRight size={16} />
            </Link>
            <Link to="/services" className="btn btn-outline" style={{ borderColor: 'white', color: 'white' }}>
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

/* ── Inline SVGs for the cards ── */

const PCSchematicSVG = () => (
  <svg viewBox="0 0 340 260" xmlns="http://www.w3.org/2000/svg" className="card-svg">
    <rect x="20" y="20" width="300" height="220" rx="8" fill="none" stroke="#C8102E" strokeWidth="2" opacity="0.3" />
    {/* Motherboard outline */}
    <rect x="40" y="40" width="180" height="160" rx="4" fill="none" stroke="#C8102E" strokeWidth="1.5" opacity="0.6" />
    {/* CPU */}
    <rect x="60" y="55" width="60" height="60" rx="3" fill="#C8102E" opacity="0.15" stroke="#C8102E" strokeWidth="1.5" />
    <rect x="72" y="67" width="36" height="36" rx="2" fill="#C8102E" opacity="0.35" />
    {/* RAM sticks */}
    {[0,1,2,3].map(i => (
      <rect key={i} x={140 + i * 14} y="50" width="8" height="55" rx="2" fill="#C8102E" opacity={i < 2 ? 0.5 : 0.2} />
    ))}
    {/* PCIe slots */}
    {[0,1].map(i => (
      <rect key={i} x="50" y={145 + i * 28} width="110" height="12" rx="2" fill="none" stroke="#C8102E" strokeWidth="1.2" opacity="0.5" />
    ))}
    {/* PSU */}
    <rect x="240" y="130" width="60" height="80" rx="4" fill="none" stroke="#C8102E" strokeWidth="1.5" opacity="0.5" />
    <circle cx="270" cy="165" r="18" fill="none" stroke="#C8102E" strokeWidth="1.2" opacity="0.4" />
    {/* Wiring lines */}
    {[0,1,2,3,4].map(i => (
      <line key={i} x1="225" y1={80 + i * 20} x2="240" y2={135 + i * 10}
        stroke="#C8102E" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.3" />
    ))}
    {/* Labels */}
    <text x="82" y="91" textAnchor="middle" fontFamily="Inter" fontSize="8" fill="#C8102E" opacity="0.8" fontWeight="700">CPU</text>
    <text x="270" y="220" textAnchor="middle" fontFamily="Inter" fontSize="7" fill="#C8102E" opacity="0.7">PSU</text>
  </svg>
)

const PCTowersSVG = () => (
  <svg viewBox="0 0 380 280" xmlns="http://www.w3.org/2000/svg" className="card-svg">
    {/* Mini tower */}
    <rect x="20" y="100" width="70" height="160" rx="6" fill="none" stroke="#333" strokeWidth="2.5" />
    <rect x="27" y="110" width="56" height="8" rx="2" fill="#444" />
    <circle cx="30" cy="125" r="5" fill="#C8102E" />
    {/* Mid tower */}
    <rect x="120" y="70" width="90" height="190" rx="8" fill="none" stroke="#333" strokeWidth="2.5" />
    <rect x="130" y="85" width="70" height="12" rx="3" fill="#444" />
    <circle cx="136" cy="106" r="7" fill="#C8102E" />
    <rect x="130" y="140" width="70" height="25" rx="4" fill="#DDD" />
    <rect x="130" y="175" width="70" height="20" rx="3" fill="#DDD" />
    {/* Full tower (red accented) */}
    <rect x="240" y="30" width="110" height="235" rx="10" fill="none" stroke="#C8102E" strokeWidth="3" />
    <rect x="325" y="30" width="25" height="235" rx="0" fill="#C8102E" opacity="0.12" />
    <rect x="253" y="50" width="80" height="16" rx="4" fill="#333" />
    <circle cx="260" cy="78" r="9" fill="#C8102E" />
    <rect x="253" y="160" width="80" height="35" rx="4" fill="#EEE" />
    <rect x="253" y="205" width="80" height="25" rx="3" fill="#EEE" />
    {[0,1,2,3,4,5].map(i => (
      <line key={i} x1={330 + i * 5} y1="40" x2={330 + i * 5} y2="65"
        stroke="#999" strokeWidth="1" />
    ))}
    {/* Ground line */}
    <line x1="15" y1="265" x2="365" y2="265" stroke="#CCC" strokeWidth="1.5" strokeDasharray="4 4" />
    <rect x="25" y="258" width="60" height="7" rx="2" fill="#444" />
    <rect x="125" y="258" width="80" height="7" rx="2" fill="#444" />
    <rect x="245" y="258" width="100" height="7" rx="2" fill="#C8102E" opacity="0.6" />
  </svg>
)

export default HomePage
