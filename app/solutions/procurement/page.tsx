import { Header } from "@/components/header"
import { FeaturesSection } from "@/components/features-section"
import { ProductCarousel } from "@/components/product-carousel"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function ProcurementPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-primary/5" />
          <div className="container relative">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance mb-6">
                Simplify Your Procurement Process
              </h1>
              <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
                Streamline vendor management, automate purchase orders, and gain AI-powered insights to optimize your
                supply chain operations with aiviox.
              </p>
            </div>
          </div>
        </section>
        <FeaturesSection />
        <ProductCarousel />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
