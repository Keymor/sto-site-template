import { business } from '../data/business.js'

export default function Hero() {
  const b = business
  return (
    <div className="hero" id="top">
      <div className="bgw">
        <img className="bg" src={b.heroImage} alt={b.heroAlt} fetchPriority="high" />
      </div>
      <div className="w">
        <div className="ht">
          <h1>
            {b.titleLines.map((line) => (
              <span className="ln" key={line}>{line} </span>
            ))}
          </h1>
          <p className="lead">{b.lead}</p>
          <div className="cta">
            <a className="btn" href="#book">Записатися на сервіс</a>
            <a className="btn o" href="#services">Ціни на послуги</a>
          </div>
          <div className="facts">
            <div>
              <b><span className="cnt" data-to={b.rating} data-digits="1">{String(b.rating).replace('.', ',')}</span> ★</b>
              оцінка в Google
            </div>
            <div>
              <b><span className="cnt" data-to={b.reviews}>{b.reviews}</span>+</b>
              відгуків
            </div>
            <div>
              <b>{b.hoursShort.value}</b>
              {b.hoursShort.label}
            </div>
          </div>
          {b.demoNote && <p className="note">{b.demoNote}</p>}
        </div>
      </div>
    </div>
  )
}
