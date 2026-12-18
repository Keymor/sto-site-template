// Vercel Serverless Function: POST /api/booking
// Пересилає заявку власнику СТО в Telegram.
// Змінні оточення: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID.
// Без них відповідає { demo: true }, і сайт показує, що працює в демо-режимі.

const clean = (v, max = 200) => String(v ?? '').replace(/[<>]/g, '').trim().slice(0, max)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const b = req.body || {}
  const booking = {
    name: clean(b.name, 80),
    phone: clean(b.phone, 30),
    car: clean(b.car, 80),
    service: clean(b.service, 80),
    date: clean(b.date, 40),
    time: clean(b.time, 10),
    msg: clean(b.msg, 500),
  }

  if (!booking.name || booking.phone.replace(/\D/g, '').length < 10 || !booking.service) {
    return res.status(400).json({ error: 'Missing fields' })
  }

  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = process.env
  if (!token || !chatId) return res.status(200).json({ ok: true, demo: true })

  const text = [
    '🔧 Нова заявка на сервіс',
    `👤 ${booking.name}, ${booking.phone}`,
    booking.car && `🚗 ${booking.car}`,
    `🛠 ${booking.service}`,
    `📅 ${booking.date} о ${booking.time}`,
    booking.msg && `💬 ${booking.msg}`,
  ]
    .filter(Boolean)
    .join('\n')

  const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text }),
  })

  if (!tg.ok) return res.status(502).json({ error: 'Telegram error' })
  return res.status(200).json({ ok: true, demo: false })
}
