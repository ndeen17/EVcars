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
      justifyContent: 'center',
      gap: '32px',
      padding: '28px',
      background: '#ffffff',
      flexWrap: 'wrap',
    }}>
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
              gap: '8px',
              background: isActive ? 'var(--ink)' : 'transparent',
              border: isActive ? 'none' : '2px solid var(--line)',
              padding: '14px 20px',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all .2s ease',
              textAlign: 'center',
            }}
            onMouseEnter={e => {
              if (!isActive) {
                e.currentTarget.style.borderColor = 'var(--ink)'
              }
            }}
            onMouseLeave={e => {
              if (!isActive) {
                e.currentTarget.style.borderColor = 'var(--line)'
              }
            }}
          >
            <span style={{
              fontFamily: 'var(--display)',
              fontWeight: 700,
              fontSize: '14px',
              letterSpacing: '.01em',
              color: isActive ? '#fff' : 'var(--ink)',
            }}>
              {m.name.split(' ')[0]} {m.short}
            </span>
            <span style={{
              fontFamily: 'var(--mono)',
              fontWeight: 700,
              fontSize: '16px',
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
