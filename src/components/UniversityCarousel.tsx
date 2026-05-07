import './UniversityCarousel.css'

const universities = [
  'MIT', 'Stanford', 'Harvard', 'Oxford', 'Cambridge', 'ETH Zürich',
  'Caltech', 'Princeton', 'Yale', 'Columbia', 'UCL', 'Imperial College',
  'Toronto', 'McGill', 'Melbourne', 'Tokyo', 'Seoul National', 'Peking',
  'NUS Singapore', 'KAIST', 'HEC Paris', 'Sorbonne', 'TU Berlin',
  'Munich TUM', 'Politecnico Milano', 'KU Leuven', 'Delft', 'Copenhagen',
  'EPFL', 'Chalmers', 'Uppsala', 'Helsinki', 'Auckland', 'Cape Town',
  'BITS Pilani', 'IIT Bombay', 'IIT Delhi', 'Tsinghua', 'Fudan',
  'USTC', 'Waseda', 'Osaka', 'POSTECH', 'HKUST', 'Chinese HK',
  'UTM Malaysia', 'UI Indonesia', 'Chulalongkorn', 'UP Manila',
  'AUC Cairo', 'KFUPM', 'AUS Sharjah', 'TAU Israel', 'METU Turkey',
]

const getInitials = (name: string) => {
  const words = name.split(' ')
  if (words.length === 1) return name.slice(0, 3).toUpperCase()
  return words.slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

const getColor = (name: string) => {
  const colors = [
    '#B5451B', '#1A3A6B', '#154734', '#862633',
    '#00356B', '#1F3D6B', '#A41034', '#4B2E83',
    '#002147', '#8C1D40', '#006747', '#E03C31',
  ]
  let hash = 0
  for (const c of name) hash = (hash * 31 + c.charCodeAt(0)) % colors.length
  return colors[Math.abs(hash)]
}

const UniCard = ({ name }: { name: string }) => (
  <div className="uni-card" title={name}>
    <div
      className="uni-card__badge"
      style={{ background: `linear-gradient(135deg, ${getColor(name)}22, ${getColor(name)}44)`, borderColor: `${getColor(name)}66` }}
    >
      <span style={{ color: getColor(name), fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.04em' }}>
        {getInitials(name)}
      </span>
    </div>
    <span className="uni-card__name">{name}</span>
  </div>
)

const UniversityCarousel = () => {
  const doubled = [...universities, ...universities]

  return (
    <section className="uni-section">
      <div className="container">
        <div className="uni-section__header animate-fadeInUp">
          <span className="badge">Trusted Worldwide</span>
          <h2 className="section-title uni-section__title">
            Approved by more than <span className="highlight">+50</span> universities worldwide
          </h2>
          <p className="section-subtitle">
            Trusted partnerships with leading institutions across the globe
          </p>
        </div>
      </div>

      <div className="uni-track-wrapper">
        <div className="uni-track">
          {doubled.map((u, i) => (
            <UniCard key={`${u}-${i}`} name={u} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default UniversityCarousel
