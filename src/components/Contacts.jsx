import { business } from '../data/business.js'

export default function Contacts() {
  const items = [
    ['Адреса', business.address],
    ['Телефон', business.phone],
    ['Графік', business.schedule],
  ]
  return (
    <>
      <section className="contact" id="contacts">
        <div className="w">
          {items.map(([label, value]) => (
            <div key={label}>
              <b>{label}</b>
              <p>{value}</p>
            </div>
          ))}
        </div>
      </section>
      <footer>
        <div className="w">© {new Date().getFullYear()} {business.name.badge} {business.name.rest}</div>
      </footer>
    </>
  )
}
