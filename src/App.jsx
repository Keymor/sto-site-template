import { useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Steps from './components/Steps.jsx'
import MobileBooking from './components/MobileBooking.jsx'
import BookingForm from './components/BookingForm.jsx'
import Contacts from './components/Contacts.jsx'
import { useScrollAnimations } from './animations.js'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function App() {
  // Послуга, обрана в картці, підставляється у форму запису.
  const [service, setService] = useState('')
  useScrollAnimations()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services onPick={setService} />
        <Steps />
        <MobileBooking />
        <BookingForm service={service} setService={setService} />
      </main>
      <Contacts />
    </>
  )
}
