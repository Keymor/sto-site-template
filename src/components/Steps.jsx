import { steps } from '../data/business.js'

export default function Steps() {
  return (
    <section className="why" id="how">
      <div className="w">
        <h2>Як ми працюємо</h2>
        <div className="steps">
          {steps.map((s) => (
            <div key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
