import './PCVisualizer.css'

interface PCConfig {
  case: boolean
  motherboard: boolean
  cpu: boolean
  ram: boolean
  storage: boolean
  psu: boolean
  gpu: boolean
  cooling: boolean
}

interface PCVisualizerProps {
  config: PCConfig
}

const PCVisualizer = ({ config }: PCVisualizerProps) => {
  return (
    <div className="pcv">
      <svg
        viewBox="0 0 520 480"
        xmlns="http://www.w3.org/2000/svg"
        className="pcv__svg"
      >
        {/* ── CASE OUTLINE ── */}
        <g className={`pcv__group${config.case ? ' pcv__group--active' : ''}`}>
          {/* Main case body */}
          <rect x="40" y="30" width="440" height="400" rx="12" ry="12"
            fill="white" stroke="#2A2A2A" strokeWidth="3" />
          {/* Case right panel accent */}
          <rect x="380" y="30" width="100" height="400" rx="0" ry="0"
            fill="#F5F5F5" stroke="#2A2A2A" strokeWidth="2" />
          {/* Top vents */}
          {[0,1,2,3,4,5].map(i => (
            <line key={i} x1={400 + i * 12} y1="46" x2={400 + i * 12} y2="68"
              stroke="#AAAAAA" strokeWidth="1.5" strokeLinecap="round" />
          ))}
          {/* Front panel buttons */}
          <circle cx="402" cy="90" r="7" fill="#2A2A2A" />
          <circle cx="402" cy="90" r="4" fill={config.case ? '#C8102E' : '#555'} />
          <rect x="395" y="104" width="14" height="5" rx="2" fill="#444" />
          <rect x="395" y="114" width="14" height="3" rx="1" fill="#555" />
          {/* Front drive bay */}
          <rect x="388" y="140" width="88" height="30" rx="4" fill="#E0E0E0" stroke="#CCCCCC" strokeWidth="1" />
          <rect x="392" y="148" width="80" height="14" rx="2" fill="#CCCCCC" />
          {/* Bottom feet */}
          <rect x="60" y="420" width="30" height="10" rx="4" fill="#333" />
          <rect x="350" y="420" width="30" height="10" rx="4" fill="#333" />
          {/* Case label */}
          {config.case && (
            <text x="60" y="460" fontFamily="Inter,sans-serif" fontSize="11" fill="#C8102E" fontWeight="600">
              Case ✓
            </text>
          )}
        </g>

        {/* ── MOTHERBOARD ── */}
        <g className={`pcv__group${config.motherboard ? ' pcv__group--active' : ''}`}>
          <rect x="65" y="50" width="300" height="340" rx="6"
            fill={config.motherboard ? '#f0f8ff' : '#F8F8F8'}
            stroke={config.motherboard ? '#C8102E' : '#CCCCCC'}
            strokeWidth={config.motherboard ? 2 : 1.5} />
          {/* PCIe slots */}
          {[0,1,2].map(i => (
            <rect key={i} x="80" y={250 + i * 30} width="180" height="16" rx="3"
              fill={config.motherboard ? '#e6eaf0' : '#EEEEEE'}
              stroke={config.motherboard ? '#9BAAC0' : '#CCCCCC'} strokeWidth="1" />
          ))}
          {/* RAM slots */}
          {[0,1,2,3].map(i => (
            <rect key={i} x={200 + i * 22} y="60" width="14" height="90" rx="3"
              fill={config.ram && i < 2 ? '#C8102E' : (config.motherboard ? '#dde4f0' : '#E8E8E8')}
              stroke={config.motherboard ? '#9BAAC0' : '#CCCCCC'} strokeWidth="1" />
          ))}
          {/* CPU socket */}
          <rect x="100" y="65" width="90" height="90" rx="4"
            fill={config.cpu ? '#fff0f0' : (config.motherboard ? '#e6eaf0' : '#EEEEEE')}
            stroke={config.cpu ? '#C8102E' : (config.motherboard ? '#9BAAC0' : '#CCCCCC')}
            strokeWidth={config.cpu ? 2 : 1} />
          <rect x="115" y="80" width="60" height="60" rx="3"
            fill={config.cpu ? '#C8102E' : (config.motherboard ? '#c0cbdc' : '#CCCCCC')} />
          {config.cpu && (
            <text x="145" y="116" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="9" fill="white" fontWeight="700">
              CPU
            </text>
          )}
          {/* Power connector */}
          <rect x="275" y="60" width="60" height="40" rx="4"
            fill={config.psu ? '#fff0f0' : (config.motherboard ? '#e6eaf0' : '#EEEEEE')}
            stroke={config.psu ? '#C8102E' : '#CCCCCC'} strokeWidth="1" />
          {[0,1,2].map(i => (
            <rect key={i} x={278 + i * 18} y="65" width="12" height="30" rx="2"
              fill={config.psu ? '#C8102E' : '#CCCCCC'} />
          ))}
          {/* SATA ports */}
          {[0,1,2].map(i => (
            <rect key={i} x="80" y={168 + i * 22} width="36" height="14" rx="3"
              fill={config.storage && i === 0 ? '#C8102E' : (config.motherboard ? '#dde4f0' : '#E8E8E8')}
              stroke="#CCCCCC" strokeWidth="1" />
          ))}
          {/* Chipset */}
          <rect x="190" y="180" width="50" height="50" rx="4"
            fill={config.motherboard ? '#c8d4e8' : '#E0E0E0'} stroke="#CCCCCC" strokeWidth="1" />
          <text x="215" y="210" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="8" fill={config.motherboard ? '#444' : '#888'} fontWeight="600">
            PCH
          </text>
          {/* M.2 slot */}
          <rect x="135" y="175" width="50" height="10" rx="2"
            fill={config.storage ? '#C8102E' : (config.motherboard ? '#dde4f0' : '#EEEEEE')}
            stroke="#CCCCCC" strokeWidth="1" />
          {/* GPU in PCIe */}
          {config.gpu && (
            <g>
              <rect x="78" y="248" width="184" height="50" rx="4"
                fill="#fff0f0" stroke="#C8102E" strokeWidth="2" />
              <rect x="85" y="255" width="140" height="36" rx="3"
                fill="#C8102E" opacity="0.85" />
              <text x="155" y="278" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="10" fill="white" fontWeight="700">
                GPU
              </text>
            </g>
          )}
          {/* Cooling fan circle */}
          {config.cooling && (
            <g>
              <circle cx="145" cy="110" r="32"
                fill="none" stroke="#C8102E" strokeWidth="2" strokeDasharray="4 3" opacity="0.7" />
              <circle cx="145" cy="110" r="8" fill="#C8102E" opacity="0.6" />
            </g>
          )}
        </g>

        {/* ── POWER SUPPLY (PSU) ── */}
        {config.psu && (
          <g>
            <rect x="395" y="300" width="80" height="100" rx="6"
              fill="#fff0f0" stroke="#C8102E" strokeWidth="2" />
            <text x="435" y="355" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="9" fill="#C8102E" fontWeight="700">
              PSU
            </text>
            <circle cx="435" cy="320" r="16" fill="none" stroke="#C8102E" strokeWidth="1.5" />
            <circle cx="435" cy="320" r="6" fill="#C8102E" opacity="0.5" />
          </g>
        )}

        {/* ── Status dots ── */}
        <g>
          {[
            { label: 'Case', ok: config.case, y: 20 },
            { label: 'Mobo', ok: config.motherboard, y: 35 },
            { label: 'CPU',  ok: config.cpu, y: 50 },
            { label: 'RAM',  ok: config.ram, y: 65 },
          ].map(({ label, ok, y }) => (
            <g key={label}>
              <circle cx="10" cy={y} r="5" fill={ok ? '#C8102E' : '#DDD'} />
              <text x="20" y={y + 4} fontFamily="Inter,sans-serif" fontSize="9" fill={ok ? '#333' : '#AAA'}>
                {label}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}

export default PCVisualizer
