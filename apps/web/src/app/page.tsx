import Navbar from '@/components/layout/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import SectorsSection from '@/components/sections/SectorsSection'
import FeaturesSection from '@/components/sections/FeaturesSection'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import StatsSection from '@/components/sections/StatsSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import PricingSection from '@/components/sections/PricingSection'
import CtaSection from '@/components/sections/CtaSection'
import Footer from '@/components/layout/Footer'

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-dark-bg">
      <Navbar />
      <HeroSection />
      <SectorsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <StatsSection />
      <TestimonialsSection />
      <PricingSection />
      <CtaSection />
      <Footer />
    </main>
  )
}
