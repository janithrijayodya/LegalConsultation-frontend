import { Hero } from '../Components/Hero'
import { Features } from '../Components/Features'
import { Services } from '../Components/Services'
import { Stats } from '../Components/Stats'
import { Pricing } from '../Components/Pricing'
import { CTA } from '../Components/CTA'
import { Footer } from '../Components/Footer'

export default function Landing() {
  return (
    <main className="pt-20">
      <Hero />
      <Features />
      <Services />
      <Stats />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  )
}
