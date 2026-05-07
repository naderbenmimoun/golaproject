import { useState } from 'react'
import { Zap, ShoppingCart, CheckCircle, Monitor, Cpu, HardDrive, Database } from 'lucide-react'
import { prebuiltSystems } from '../data/products'
import './PrebuiltPage.css'

const filterBadges = ['All', 'GAMING', 'HYDRO', 'OFFICE']

const PrebuiltPage = () => {
  const [filter, setFilter] = useState('All')
  const [ordered, setOrdered] = useState<string | null>(null)

  const filtered = filter === 'All'
    ? prebuiltSystems
    : prebuiltSystems.filter(s => s.badge === filter)

  const handleOrder = (id: string) => {
    setOrdered(id)
    setTimeout(() => setOrdered(null), 3500)
  }

  return (
    <div className="pb page-enter">
      {/* Header */}
      <div className="pb__header">
        <div className="container">
          <span className="badge">Ready to ship</span>
          <h1 className="section-title pb__title">Prebuilt Systems</h1>
          <p className="section-subtitle">
            Expert-configured PCs — tested, optimised, and ready to ship.
          </p>

          {/* Filter pills */}
          <div className="pb__filters">
            {filterBadges.map(f => (
              <button
                key={f}
                className={`pb__filter-btn${filter === f ? ' pb__filter-btn--active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cards grid */}
      <div className="container pb__grid">
        {filtered.map((sys, i) => (
          <div
            key={sys.id}
            className={`pb__card animate-fadeInUp delay-${i + 1}`}
            style={{ '--badge-color': sys.badgeColor } as React.CSSProperties}
          >
            {/* Card header */}
            <div className="pb__card-header">
              <PCTowerIcon />
              <div className="pb__card-badges">
                <span
                  className="pb__badge"
                  style={{ background: sys.badgeColor }}
                >
                  {sys.badge}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="pb__card-body">
              <h2 className="pb__card-name">{sys.name}</h2>
              <p className="pb__card-sub">{sys.subtitle}</p>

              {/* Highlights */}
              <div className="pb__highlights">
                {sys.highlights.map(h => (
                  <span key={h} className="pb__highlight">
                    <CheckCircle size={12} /> {h}
                  </span>
                ))}
              </div>

              {/* Specs */}
              <div className="pb__specs">
                <div className="pb__spec">
                  <Cpu size={14} />
                  <span><strong>CPU</strong> {sys.specs.cpu}</span>
                </div>
                <div className="pb__spec">
                  <Monitor size={14} />
                  <span><strong>GPU</strong> {sys.specs.gpu}</span>
                </div>
                <div className="pb__spec">
                  <Database size={14} />
                  <span><strong>RAM</strong> {sys.specs.ram}</span>
                </div>
                <div className="pb__spec">
                  <HardDrive size={14} />
                  <span><strong>Storage</strong> {sys.specs.storage}</span>
                </div>
              </div>

              {/* Power + Price */}
              <div className="pb__card-footer">
                <span className="pb__power">
                  <Zap size={14} /> {sys.power}W
                </span>
                <div className="pb__price-block">
                  <span className="pb__price">{sys.price.toLocaleString()} DT</span>
                  <button
                    className={`btn btn-primary pb__order-btn${ordered === sys.id ? ' pb__order-btn--done' : ''}`}
                    onClick={() => handleOrder(sys.id)}
                  >
                    <ShoppingCart size={15} />
                    {ordered === sys.id ? 'Ordered!' : 'Order now'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="pb__cta container">
        <div className="pb__cta-inner">
          <h3>Need something specific?</h3>
          <p>Our engineers can build a custom configuration tailored exactly to your requirements.</p>
          <a href="/custom-build" className="btn btn-primary">Go to Custom Build</a>
        </div>
      </div>
    </div>
  )
}

const PCTowerIcon = () => (
  <svg viewBox="0 0 120 200" className="pb__tower-svg" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="10" width="90" height="175" rx="8" fill="none" stroke="#333" strokeWidth="3" />
    <rect x="85" y="10" width="20" height="175" rx="0" fill="#EEE" stroke="#CCC" strokeWidth="1" />
    <rect x="22" y="25" width="55" height="10" rx="3" fill="#444" />
    <circle cx="27" cy="47" r="7" fill="#C8102E" />
    <rect x="22" y="60" width="55" height="22" rx="3" fill="#DDD" stroke="#CCC" strokeWidth="1" />
    <rect x="22" y="90" width="55" height="18" rx="3" fill="#DDD" stroke="#CCC" strokeWidth="1" />
    {[0,1,2,3,4].map(i => (
      <line key={i} x1={90 + i * 3} y1="18" x2={90 + i * 3} y2="38"
        stroke="#AAA" strokeWidth="1" />
    ))}
    <rect x="20" y="175" width="80" height="8" rx="2" fill="#333" />
  </svg>
)

export default PrebuiltPage
