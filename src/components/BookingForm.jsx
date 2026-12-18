import { useMemo, useRef, useState, useEffect } from 'react'
import { business, services } from '../data/business.js'
import { popIn } from '../animations.js'

const dayNames = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
const sameDay = (a, b) => a.toDateString() === b.toDateString()

// Найближчі 6 робочих днів.
function nextDays() {
  const now = new Date()
  const days = []
  for (let n = 0; days.length < 6 && n < 14; n++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + n)
    if (business.workDays.includes(d.getDay())) days.push(d)
  }
  return days
}

// Демо-зайнятість слотів. У робочій версії її віддає календар або CRM.
function isBusy(dayIndex, slotIndex, day, slot) {
  const pastToday = sameDay(day, new Date()) && Number(slot.slice(0, 2)) <= new Date().getHours()
  return pastToday || (dayIndex * 3 + slotIndex * 5) % 7 === 2
}

const empty = { name: '', phone: '', car: '', msg: '' }

export default function BookingForm({ service, setService }) {
  const days = useMemo(nextDays, [])
  const [fields, setFields] = useState(empty)
  const [day, setDay] = useState(-1)
  const [time, setTime] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(null)
  const okRef = useRef(null)

  useEffect(() => { if (done) popIn(okRef.current) }, [done])

  const set = (key) => (e) => setFields({ ...fields, [key]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    const miss = []
    if (!fields.name.trim()) miss.push("ім'я")
    if (fields.phone.replace(/\D/g, '').length < 10) miss.push('телефон')
    if (!service) miss.push('послугу')
    if (day < 0) miss.push('день')
    if (!time) miss.push('час')
    if (miss.length) return setError(`Вкажіть: ${miss.join(', ')}.`)

    setError('')
    setSending(true)
    const date = days[day].toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' })
    const booking = { ...fields, service, date, time }

    let demo = true
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking),
      })
      if (res.ok) demo = Boolean((await res.json()).demo)
    } catch {
      // Без бекенда (локальний vite dev) форма працює в демо-режимі.
    }

    setSending(false)
    setDone({ ...booking, demo })
    setFields(empty)
    setService('')
    setDay(-1)
    setTime('')
  }

  return (
    <section className="book" id="book">
      <div className="w">
        <div className="side">
          <h2>Запис на обслуговування</h2>
          <p>
            Залиште заявку, і майстер передзвонить, щоб підтвердити час. Якщо зручніше, телефонуйте: <b>{business.phone}</b>.
          </p>
          <div className="tg">
            <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="12" fill="#229ed9" />
              <path d="M5.5 11.7l11-4.3c.5-.2 1 .1.8.9l-1.9 8.9c-.1.6-.5.8-1 .5l-2.8-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-2.9 5.2-4.7c.2-.2 0-.3-.3-.1l-6.4 4-2.8-.9c-.6-.2-.6-.6.1-.9z" fill="#fff" />
            </svg>
            <div>Кожна заявка миттєво приходить власнику в Telegram.</div>
          </div>
        </div>

        <form onSubmit={submit} noValidate>
          <label>Ім'я<input id="name" value={fields.name} onChange={set('name')} autoComplete="name" placeholder="Олександр" /></label>
          <label>Телефон<input id="phone" type="tel" value={fields.phone} onChange={set('phone')} autoComplete="tel" placeholder="+380 67 123 45 67" /></label>
          <label>Авто<input id="car" value={fields.car} onChange={set('car')} placeholder="Skoda Octavia 2016" /></label>
          <label>
            Послуга
            <select id="service" value={service} onChange={(e) => setService(e.target.value)}>
              <option value="">Оберіть послугу</option>
              {services.map((s) => <option key={s.name}>{s.name}</option>)}
            </select>
          </label>

          <fieldset className="full">
            <legend>День</legend>
            <div className="slots">
              {days.map((d, i) => (
                <label className="chip" key={d.toISOString()}>
                  <input type="radio" name="day" checked={day === i} onChange={() => { setDay(i); setTime('') }} />
                  <span>{sameDay(d, new Date()) ? 'Сьогодні' : `${dayNames[d.getDay()]} ${d.getDate()}`}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="full">
            <legend>Час</legend>
            <div className="slots">
              {business.slots.map((t, i) => {
                const busy = day >= 0 && isBusy(day, i, days[day], t)
                return (
                  <label className="chip" key={t}>
                    <input type="radio" name="time" disabled={day < 0 || busy} checked={time === t} onChange={() => setTime(t)} />
                    <span>{t}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          <label className="full">
            Що турбує (необов'язково)
            <textarea id="msg" rows="3" value={fields.msg} onChange={set('msg')} placeholder="Стукає спереду справа на ямах" />
          </label>

          <div className="err full" role="alert">{error}</div>
          <button className="btn full" type="submit" disabled={sending}>{sending ? 'Надсилаємо…' : 'Записатися'}</button>

          {done && (
            <div className="ok on" ref={okRef} role="status">
              Дякуємо, {done.name}! Ви записані на «{done.service}» {done.date} о {done.time}. Майстер передзвонить на {done.phone}, щоб підтвердити.
              {done.demo && ' (Демо-режим: заявку не відправлено.)'}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
