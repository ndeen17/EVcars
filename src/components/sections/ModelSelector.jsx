import { useCarStore } from '../../store/useCarStore'
import { CAR_MODELS } from '../../lib/colors'

const MODELS_LIST = Object.entries(CAR_MODELS)

export default function ModelSelector() {
  const activeModel = useCarStore(s => s.activeModel)
  const setActiveModel = useCarStore(s => s.setActiveModel)
  const model = CAR_MODELS[activeModel]

  const fmtN = n => '₦' + (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'm'

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-start',
      gap: '12px',
      padding: '16px',
      background: '#ffffff',
      overflowX: 'auto',
      WebkitOverflowScrolling: 'touch',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
    }}
    className="hide-scrollbar"
    >
      {MODELS_LIST.map(([key, m]) => {
        const isActive = activeModel === key
        return (
          <button
            key={key}
            onClick={() => setActiveModel(key)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              background: isActive ? 'var(--ink)' : 'transparent',
              border: isActive ? 'none' : '1.5px solid var(--line)',
              padding: '10px 20px',
              borderRadius: '24px',
              cursor: 'pointer',
              transition: 'all .25s cubic-bezier(0.4, 0, 0.2, 1)',
              textAlign: 'center',
              boxShadow: isActive ? '0 6px 20px rgba(4,9,92,0.12)' : 'none',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
            onMouseEnter={e => {
              if (!isActive) {
                e.currentTarget.style.borderColor = 'var(--ink)'
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(4,9,92,0.1)'
              }
            }}
            onMouseLeave={e => {
              if (!isActive) {
                e.currentTarget.style.borderColor = 'var(--line)'
                e.currentTarget.style.boxShadow = 'none'
              }
            }}
          >
            <span style={{
              fontFamily: 'var(--display)',
              fontWeight: 700,
              fontSize: '12px',
              letterSpacing: '.01em',
              color: isActive ? '#fff' : 'var(--ink)',
            }}>
              {m.name.split(' ')[0]} {m.short}
            </span>
            <span style={{
              fontFamily: 'var(--mono)',
              fontWeight: 700,
              fontSize: '14px',
              letterSpacing: '-.02em',
              color: isActive ? '#fff' : 'var(--cobalt)',
            }}>
              {fmtN(m.price)}
            </span>
          </button>
        )
      })}
    </div>
  )
}
