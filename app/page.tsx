import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { TrustedBrands } from "@/components/trusted-brands"
import { SolutionsOverview } from "@/components/solutions-overview"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PricingPreview } from "@/components/pricing-preview"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <TrustedBrands />
        <SolutionsOverview />
        <TestimonialsSection />
        <PricingPreview />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
