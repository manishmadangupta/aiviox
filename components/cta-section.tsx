import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">
            Ready to transform your procurement process?
          </h2>
          <p className="text-xl opacity-90 text-balance mb-8">
            Join thousands of companies already using ProcurePro to streamline their operations and save money on every
            purchase.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
              <Link href="/contact">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              asChild
            >
              <Link href="/contact">Book a Demo</Link>
            </Button>
          </div>

          <p className="text-sm opacity-75 mt-4">No setup fees • Cancel anytime • 24/7 support</p>
        </div>
      </div>
    </section>
  )
}
