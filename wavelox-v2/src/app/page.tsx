import Hero from '../components/sections/Hero/Hero'
import Vision from '../components/sections/Vision/Vision'
import Services from '../components/sections/Services/Services'
import Featured from '../components/sections/Featured/Featured'
import Gallery from '../components/sections/Portfolio/Portfolio'
import Collaboration from '../components/sections/Collaboration/Collaboration'
import BTS from '../components/sections/BTS/BTS'
import Updates from '../components/sections/Updates/Updates'
import Pricing from '../components/sections/Pricing/Pricing'
import Contact from '../components/sections/Contact/Contact'
import FAQ from '../components/sections/FAQ/FAQ'
import React from 'react'

export default function Page() {
  return (
    <>
      <Hero />
      <Vision />
      <Services />
      <Featured />
      <Gallery />
      <Collaboration />
      <BTS />
      <Updates />
      <Pricing />
      <Contact />
      <FAQ />
    </>
  )
}

