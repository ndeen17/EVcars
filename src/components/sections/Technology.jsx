const ITEMS = [
  {
    num:   '01 / CHARGING',
    title: 'Home charger — free install',
    body:  'A 7.4 kW wall charger and certified installation at your home or office comes with every car. Full charge overnight, even on inverter power.',
  },
  {
    num:   '02 / WARRANTY',
    title: 'Manufacturer warranty included',
    body:  'All vehicles carry original manufacturer warranty. Our Abuja team handles every service and claim in-country — no shipping parts abroad, no long waits.',
  },
  {
    num:   '03 / DELIVERY',
    title: 'Nationwide delivery',
    body:  'We deliver anywhere in Nigeria — duty paid, pre-delivery inspected, and registered. You drive away on day one, or we bring it to your door.',
  },
]

export default function Technology() {
  return (
    <section id="technology" style={{ padding: '0 0' }}>
      <div style={{
        background: 'var(--ink)', color: 'var(--porcelain)',
        borderRadius: '20px', maxWidth: '1240px', margin: '0 auto 0',
        padding: 'clamp(44px,6vw,64px) clamp(24px,4vw,48px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))',
        gap: '40px',
      }}>
        <div style={{ gridColumn: '1/-1', marginBottom: '-12px' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: '11px', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--cobalt)', marginBottom: '12px', fontWeight: 600 }}>
            Ownership
          </div>
          <h2 className="display-heading" style={{ fontSize: 'clamp(26px,3vw,38px)', color: '#fff', fontWeight: 700 }}>
            Everything handled.
          </h2>
        </div>

        {ITEMS.map((item, i) => (
          <div key={i} className="fade-up" style={{ transitionDelay: `${i * .1}s` }}>
            <div style={{ fontFamily: 'var(--mono)', color: 'var(--cobalt)', fontSize: '12px', letterSpacing: '.1em', marginBottom: '14px', fontWeight: 600 }}>
              {item.num}
            </div>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: '17px', fontWeight: 700, letterSpacing: '.01em', color: '#fff', marginBottom: '10px' }}>
              {item.title}
            </h3>
            <p style={{ color: '#a0a8ba', fontSize: '14px', lineHeight: 1.7 }}>
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
