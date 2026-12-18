import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Усі анімації сторінки в одному місці. useGSAP сам прибирає їх при розмонтуванні.
export function useScrollAnimations() {
  useGSAP(() => {
    if (reduced()) return

    // Перший екран: фото наближається, текст з'являється по черзі.
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.bg', { scale: 1.18, duration: 2.2, ease: 'power2.out' })
      .from('.hero h1 .ln', { yPercent: 60, opacity: 0, duration: 0.9, stagger: 0.15 }, 0.2)
      .from('.lead', { y: 24, opacity: 0, duration: 0.7 }, 0.6)
      .from('.hero .cta .btn', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, 0.8)
      .from('.facts div', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, 1)

    // Рейтинг і кількість відгуків рахуються вгору.
    document.querySelectorAll('.cnt').forEach((el) => {
      const to = Number(el.dataset.to)
      const digits = Number(el.dataset.digits || 0)
      const o = { v: 0 }
      gsap.to(o, {
        v: to,
        duration: 1.6,
        delay: 1,
        ease: 'power2.out',
        onUpdate: () => (el.textContent = o.v.toFixed(digits).replace('.', ',')),
      })
    })

    // Паралакс фото при прокручуванні.
    gsap.to('.bg', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    })

    const rise = (sel, trigger, extra = {}) =>
      gsap.from(sel, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger, start: 'top 80%' },
        ...extra,
      })

    rise('#services h2', '#services')
    rise('.svc button', '.svc')
    rise('#how h2', '#how')
    rise('.steps div', '.steps', { stagger: 0.15 })

    // Блок «запис з телефона»: телефон оживає і приходить сповіщення.
    const mt = gsap.timeline({ scrollTrigger: { trigger: '.mob', start: 'top 70%' }, defaults: { ease: 'power3.out' } })
    mt.from('.mob h2, .lead2', { y: 30, opacity: 0, duration: 0.6, stagger: 0.1 })
      .from('.ticks li', { x: -30, opacity: 0, duration: 0.5, stagger: 0.12 }, '-=.3')
      .from('.phone', { y: 80, rotate: -6, opacity: 0, duration: 0.9 }, 0)
      .from('.pd', { backgroundColor: '#fff', color: '#121a1c', duration: 0.3 }, 1)
      .from('.pt', { backgroundColor: '#fff', color: '#121a1c', duration: 0.3 }, 1.5)
      .to('.ph-btn', { scale: 0.94, duration: 0.12, yoyo: true, repeat: 1 }, 2)
      .from('.ph-ok', { opacity: 0, y: 10, duration: 0.4 }, 2.3)
      .from('.notif', { x: 60, opacity: 0, scale: 0.8, duration: 0.6, ease: 'back.out(1.8)' }, 2.6)
    gsap.to('.phone', { y: -12, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 3 })

    rise('.book .side', '.book', { x: -40, y: 0 })
    rise('.book form', '.book', { x: 40, y: 0 })
    rise('.contact .w > div', '.contact')
  })
}

export function popIn(el) {
  if (!el || reduced()) return
  gsap.from(el, { scale: 0.9, opacity: 0, duration: 0.5, ease: 'back.out(2)' })
}
