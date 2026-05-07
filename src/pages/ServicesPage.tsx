import './ServicesPage.css'

const services = [
  {
    icon: '🔧',
    title: 'Hardware Servicing',
    desc: 'Full diagnostic, repair and replacement for any PC hardware issue.',
    color: '#C8102E',
  },
  {
    icon: '💽',
    title: 'SSD Upgrades',
    desc: 'Boost your system speed with professional SSD installation and data migration.',
    color: '#1565C0',
  },
  {
    icon: '🖥️',
    title: 'PC Maintenance',
    desc: 'Deep cleaning, thermal paste application, cable management and optimization.',
    color: '#2E7D32',
  },
  {
    icon: '💻',
    title: 'OS Installation',
    desc: 'Windows, Linux and driver setup for a fresh, clean system experience.',
    color: '#6A1B9A',
  },
  {
    icon: '⚙️',
    title: 'Custom Builds',
    desc: 'Tailor-made PCs configured to your exact needs and budget.',
    color: '#C8102E',
  },
  {
    icon: '📦',
    title: 'Prebuilt Systems',
    desc: 'Expert-configured GAMING, HYDRO, and OFFICE systems ready to ship.',
    color: '#E65100',
  },
  {
    icon: '🎨',
    title: 'PC Branding',
    desc: 'Custom cable sleeving, paint, decals and RGB theming for your build.',
    color: '#00838F',
  },
  {
    icon: '🌐',
    title: 'Web Development',
    desc: 'Professional websites and digital solutions for businesses in Tunisia.',
    color: '#37474F',
  },
  {
    icon: '📡',
    title: 'Network Setup',
    desc: 'LAN/WLAN installation, configuration and troubleshooting.',
    color: '#4527A0',
  },
  {
    icon: '🔒',
    title: 'Security & Antivirus',
    desc: 'Protection setup, virus removal and privacy hardening.',
    color: '#B71C1C',
  },
  {
    icon: '💾',
    title: 'Data Recovery',
    desc: 'Professional retrieval of data from failing or corrupted drives.',
    color: '#1B5E20',
  },
  {
    icon: '📱',
    title: 'Peripheral Setup',
    desc: 'Monitors, keyboards, mice, headsets — expert installation and config.',
    color: '#F57F17',
  },
]

const process = [
  { step: '01', title: 'Consultation', desc: 'Discuss your needs and budget with our experts.' },
  { step: '02', title: 'Quote', desc: 'Receive a transparent, no-obligation price estimate.' },
  { step: '03', title: 'Build / Service', desc: 'Our certified technicians get to work.' },
  { step: '04', title: 'Quality Check', desc: 'Stress testing and full diagnostic before delivery.' },
  { step: '05', title: 'Delivery', desc: 'Fast nationwide delivery or in-store pickup.' },
]

const ServicesPage = () => (
  <div className="srv page-enter">
    {/* Header */}
    <div className="srv__header">
      <div className="container">
        <span className="badge">What we offer</span>
        <h1 className="section-title srv__title">Our Services</h1>
        <p className="section-subtitle">
          From a quick SSD swap to a full custom build — GOLA SERVICES has you covered.
        </p>
      </div>
    </div>

    {/* Services grid */}
    <section className="srv__grid-section">
      <div className="container">
        <div className="srv__grid">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`srv__card animate-fadeInUp delay-${(i % 5) + 1}`}
              style={{ '--svc-color': s.color } as React.CSSProperties}
            >
              <div className="srv__card-icon-wrap">
                <span className="srv__card-icon">{s.icon}</span>
              </div>
              <h3 className="srv__card-title">{s.title}</h3>
              <p className="srv__card-desc">{s.desc}</p>
              <span className="srv__card-arrow">→</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Process timeline */}
    <section className="srv__process">
      <div className="container">
        <div className="srv__process-header">
          <span className="badge">How it works</span>
          <h2 className="section-title">Our Process</h2>
          <p className="section-subtitle">Simple, transparent, professional.</p>
        </div>
        <div className="srv__timeline">
          {process.map((p, i) => (
            <div key={p.step} className={`srv__step animate-fadeInUp delay-${i + 1}`}>
              <div className="srv__step-num">{p.step}</div>
              {i < process.length - 1 && <div className="srv__step-line" />}
              <h4 className="srv__step-title">{p.title}</h4>
              <p className="srv__step-desc">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Contact banner */}
    <section className="srv__contact">
      <div className="container srv__contact-inner">
        <div>
          <h2 className="srv__contact-title">Ready to get started?</h2>
          <p className="srv__contact-sub">
            Call us at <strong>+216 71 709 558</strong> or <strong>+216 97 712 681</strong>
          </p>
        </div>
        <a href="tel:+21671709558" className="btn btn-primary">
          📞 Call Now
        </a>
      </div>
    </section>
  </div>
)

export default ServicesPage
