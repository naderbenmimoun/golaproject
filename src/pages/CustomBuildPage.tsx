import { useState } from 'react'
import { X, Plus, ChevronDown, ChevronUp, Zap, ShoppingCart, Info, RotateCcw } from 'lucide-react'
import PCVisualizer from '../components/PCVisualizer'
import { componentCategories, type BuildConfig, type ComponentOption } from '../data/products'
import './CustomBuildPage.css'

const emptyConfig: BuildConfig = {
  case: null,
  motherboard: null,
  cpu: null,
  ram: null,
  storage: null,
  psu: null,
  gpu: null,
  cooling: null,
}

const CustomBuildPage = () => {
  const [config, setConfig] = useState<BuildConfig>({ ...emptyConfig })
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const [detailOpen, setDetailOpen] = useState<ComponentOption | null>(null)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const totalPrice = Object.values(config).reduce((s, c) => s + (c?.price ?? 0), 0)
  const totalPower = Object.values(config).reduce((s, c) => s + (c?.power ?? 0), 0)

  const pcConfig = {
    case: !!config.case,
    motherboard: !!config.motherboard,
    cpu: !!config.cpu,
    ram: !!config.ram,
    storage: !!config.storage,
    psu: !!config.psu,
    gpu: !!config.gpu,
    cooling: !!config.cooling,
  }

  const toggleExpand = (key: string) =>
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }))

  const selectComponent = (key: keyof BuildConfig, option: ComponentOption) => {
    setConfig(prev => ({ ...prev, [key]: option }))
    setExpanded(prev => ({ ...prev, [key]: false }))
  }

  const removeComponent = (key: keyof BuildConfig) => {
    setConfig(prev => ({ ...prev, [key]: null }))
  }

  const resetBuild = () => {
    setConfig({ ...emptyConfig })
    setExpanded({})
  }

  const handleOrder = () => {
    if (totalPrice === 0) return
    setOrderPlaced(true)
    setTimeout(() => setOrderPlaced(false), 4000)
  }

  return (
    <div className="cb page-enter">
      {/* Header */}
      <div className="cb__header">
        <div className="container cb__header-inner">
          <div>
            <span className="badge">PC Configurator</span>
            <h1 className="section-title cb__title">Custom Build</h1>
            <p className="section-subtitle">Pick your components and watch your PC come to life</p>
          </div>
          <button className="btn btn-ghost" onClick={resetBuild}>
            <RotateCcw size={15} /> Reset build
          </button>
        </div>
      </div>

      <div className="container cb__layout">
        {/* ── LEFT: Component picker ── */}
        <div className="cb__picker">
          <div className="cb__picker-header">
            <span className="cb__picker-title">Pick your components</span>
            <span className="cb__picker-count">
              {Object.values(config).filter(Boolean).length} / {componentCategories.length} selected
            </span>
          </div>

          {componentCategories.map(cat => {
            const selected = config[cat.key]
            const isOpen = expanded[cat.key]

            return (
              <div key={cat.key} className={`cb__cat${selected ? ' cb__cat--selected' : ''}`}>
                {/* Category header */}
                <div className="cb__cat-header">
                  <div className="cb__cat-info">
                    <span className="cb__cat-icon">{cat.icon}</span>
                    <span className="cb__cat-label">{cat.label}</span>
                    {selected && (
                      <span className="cb__cat-selected-name">{selected.name}</span>
                    )}
                  </div>
                  <div className="cb__cat-actions">
                    {selected && (
                      <>
                        <button
                          className="cb__cat-btn cb__cat-btn--info"
                          onClick={() => setDetailOpen(selected)}
                          title="Details"
                        >
                          <Info size={14} />
                        </button>
                        <button
                          className="cb__cat-btn cb__cat-btn--remove"
                          onClick={() => removeComponent(cat.key)}
                          title="Remove"
                        >
                          <X size={14} />
                        </button>
                      </>
                    )}
                    <button
                      className="cb__cat-btn cb__cat-btn--toggle"
                      onClick={() => toggleExpand(cat.key)}
                      title={isOpen ? 'Collapse' : 'Add'}
                    >
                      {isOpen ? <ChevronUp size={16} /> : <Plus size={16} />}
                    </button>
                  </div>
                </div>

                {/* Options list */}
                {isOpen && (
                  <div className="cb__options animate-fadeIn">
                    {cat.options.map(opt => (
                      <div
                        key={opt.id}
                        className={`cb__option${config[cat.key]?.id === opt.id ? ' cb__option--active' : ''}`}
                      >
                        <div className="cb__option-main" onClick={() => selectComponent(cat.key, opt)}>
                          <div>
                            <span className="cb__option-name">{opt.name}</span>
                            <span className="cb__option-mfr">{opt.manufacturer}</span>
                          </div>
                          <div className="cb__option-right">
                            <span className="cb__option-price">{opt.price} DT</span>
                            {opt.power > 0 && (
                              <span className="cb__option-power">
                                <Zap size={11} /> {opt.power}W
                              </span>
                            )}
                          </div>
                        </div>
                        {/* Specs preview on hover/expand */}
                        <div className="cb__option-specs">
                          {Object.entries(opt.specs).map(([k, v]) => (
                            <span key={k} className="cb__spec-tag">
                              <strong>{k}:</strong> {v}
                            </span>
                          ))}
                        </div>
                        <div className="cb__option-btns">
                          <button className="btn btn-ghost btn--sm" onClick={() => setDetailOpen(opt)}>
                            Details
                          </button>
                          <button className="btn btn-primary btn--sm" onClick={() => selectComponent(cat.key, opt)}>
                            {config[cat.key]?.id === opt.id ? '✓ Selected' : 'Add'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* ── RIGHT: Visualizer + Summary ── */}
        <div className="cb__right">
          <div className="cb__vis-card">
            <PCVisualizer config={pcConfig} />

            <div className="cb__summary">
              <div className="cb__summary-row cb__summary-power">
                <Zap size={18} className="cb__power-icon" />
                <span className="cb__power-label">Power:</span>
                <span className="cb__power-value">{totalPower} W</span>
              </div>
              <div className="cb__summary-row cb__summary-total">
                <span>Total:</span>
                <span className="cb__total-value">{totalPrice} DT</span>
              </div>
            </div>

            <button
              className={`btn btn-primary cb__order-btn${totalPrice === 0 ? ' btn--disabled' : ''}`}
              onClick={handleOrder}
              disabled={totalPrice === 0}
            >
              <ShoppingCart size={16} />
              {orderPlaced ? '✓ Order placed!' : 'Order'}
            </button>

            {orderPlaced && (
              <p className="cb__order-success animate-fadeIn">
                🎉 Your custom build order has been received! We'll contact you within 24h.
              </p>
            )}
          </div>

          {/* Component summary list */}
          <div className="cb__selected-list">
            <h3 className="cb__selected-title">Selected Components</h3>
            {componentCategories.map(cat => (
              <div key={cat.key} className="cb__selected-item">
                <span className="cb__selected-cat">{cat.icon} {cat.label}</span>
                <span className="cb__selected-val">
                  {config[cat.key] ? (
                    <>
                      <span className="cb__selected-comp-name">{config[cat.key]!.name}</span>
                      <span className="cb__selected-comp-price">{config[cat.key]!.price} DT</span>
                    </>
                  ) : (
                    <span className="cb__selected-empty">Not selected</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {detailOpen && (
        <div className="cb__modal-overlay animate-fadeIn" onClick={() => setDetailOpen(null)}>
          <div className="cb__modal" onClick={e => e.stopPropagation()}>
            <button className="cb__modal-close" onClick={() => setDetailOpen(null)}>
              <X size={20} />
            </button>
            <h2 className="cb__modal-name">{detailOpen.name}</h2>
            <p className="cb__modal-mfr">{detailOpen.manufacturer}</p>
            <div className="cb__modal-specs">
              {Object.entries(detailOpen.specs).map(([k, v]) => (
                <div key={k} className="cb__modal-spec-row">
                  <span className="cb__modal-spec-key">{k}</span>
                  <span className="cb__modal-spec-val">{v}</span>
                </div>
              ))}
              {detailOpen.power > 0 && (
                <div className="cb__modal-spec-row">
                  <span className="cb__modal-spec-key">Power Draw</span>
                  <span className="cb__modal-spec-val">{detailOpen.power} W</span>
                </div>
              )}
            </div>
            <div className="cb__modal-footer">
              <span className="cb__modal-price">{detailOpen.price} DT</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CustomBuildPage
