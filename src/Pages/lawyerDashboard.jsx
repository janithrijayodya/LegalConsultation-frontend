import React from 'react'
import { Hero } from '../Components/Hero'
import { Services } from '../Components/Services'
import { Features } from '../Components/Features'
import { Stats } from '../Components/Stats'
import { Pricing } from '../Components/Pricing'
import { CTA } from '../Components/CTA'
import { Footer } from '../Components/Footer'

const lawyerDashboard = () => {
  return (
    <div>
      <Hero />
      <Features />
      <Services />
      <Stats />
      <Pricing />
      <CTA />
      <Footer />

    </div>
  )
}

export default lawyerDashboard
