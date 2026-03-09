import Navbar from '@/components/ui/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import ProblemSection from '@/components/sections/ProblemSection'
import SolutionSection from '@/components/sections/SolutionSection'
import HowItWorksSection from '@/components/sections/HowItWorksSection'
import CoreFeaturesSection from '@/components/sections/CoreFeaturesSection'
import AIFeaturesSection from '@/components/sections/AIFeaturesSection'
import TargetUsersSection from '@/components/sections/TargetUsersSection'
import MonetisationSection from '@/components/sections/MonetisationSection'
import ProductPreviewSection from '@/components/sections/ProductPreviewSection'
import CTASection from '@/components/sections/CTASection'
import Footer from '@/components/ui/Footer'

export default function Home() {
  return (
    <main id="main-content">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <CoreFeaturesSection />
      <AIFeaturesSection />
      <TargetUsersSection />
      <MonetisationSection />
      <ProductPreviewSection />
      <CTASection />
      <Footer />
    </main>
  )
}
