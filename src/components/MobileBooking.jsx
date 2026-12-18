import { mobilePerks } from '../data/business.js'

// Ілюстрація: телефон з формою запису і сповіщення власнику в Telegram.
// Анімацію задає animations.js.
export default function MobileBooking() {
  return (
    <section className="mob" id="mobile">
      <div className="w">
        <div className="mt">
          <h2>Зручний запис з телефона</h2>
          <p className="lead2">Без дзвінків і очікування на лінії. Запис займає пів хвилини, навіть якщо ви стоїте в заторі.</p>
          <ul className="ticks">
            {mobilePerks.map((p) => (
              <li key={p.title}><b>{p.title}</b> {p.text}</li>
            ))}
          </ul>
          <a className="btn" href="#book">Спробувати запис</a>
        </div>
        <div className="scene" aria-hidden="true">
          <div className="phone">
            <div className="scr">
              <div className="ph-top">9:41<span>●●● ▮</span></div>
              <div className="ph-h">Запис на сервіс</div>
              <div className="ph-l">Послуга</div>
              <div className="ph-sel">Заміна оливи і фільтрів</div>
              <div className="ph-l">День</div>
              <div className="ph-row"><i>Пн 21</i><i className="on pd">Вт 22</i><i>Ср 23</i></div>
              <div className="ph-l">Час</div>
              <div className="ph-row"><i className="off">09:00</i><i>10:30</i><i className="on pt">12:00</i><i>13:30</i></div>
              <div className="ph-btn">Записатися</div>
              <div className="ph-ok">✓ Ви записані на вт, 22 о 12:00</div>
            </div>
          </div>
          <div className="notif">
            <b>Нова заявка</b>Олександр, Skoda Octavia<br />Заміна оливи · вт 22, 12:00
          </div>
        </div>
      </div>
    </section>
  )
}
