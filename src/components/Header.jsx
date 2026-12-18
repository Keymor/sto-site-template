import { business } from '../data/business.js'

const links = [
  ['#services', 'Послуги'],
  ['#how', 'Як ми працюємо'],
  ['#mobile', 'Запис з телефона'],
  ['#contacts', 'Контакти'],
]

export default function Header() {
  return (
    <header>
      <div className="w">
        <a className="logo" href="#top">
          <b>{business.name.badge}</b> {business.name.rest}
        </a>
        <nav>
          {links.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <a className="btn" href="#book">Записатися</a>
      </div>
    </header>
  )
}
