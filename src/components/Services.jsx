import { services } from '../data/business.js'

export default function Services({ onPick }) {
  const pick = (name) => {
    onPick(name)
    document.getElementById('book')?.scrollIntoView()
    document.getElementById('name')?.focus({ preventScroll: true })
  }

  return (
    <section id="services">
      <div className="w">
        <h2>Послуги і ціни</h2>
        <div className="svc">
          {services.map((s) => (
            <button type="button" key={s.name} onClick={() => pick(s.name)}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <span className="pr">{s.price}</span>
            </button>
          ))}
        </div>
        <p className="note" style={{ marginTop: 14 }}>
          Натисніть на послугу, щоб одразу записатися на неї. Ціни орієнтовні, точну вартість назве майстер після огляду.
        </p>
      </div>
    </section>
  )
}
