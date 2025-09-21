"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, X, ArrowRight, Star } from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: "Starter",
      description: "Perfect for small teams getting started with business automation",
      monthlyPrice: 0,
      annualPrice: 0,
      popular: false,
      features: [
        { name: "1 Business Solution (Procurement)", included: true },
        { name: "Up to 50 transactions/month", included: true },
        { name: "Basic reporting", included: true },
        { name: "Email support", included: true },
        { name: "Standard templates", included: true },
        { name: "Multiple solutions", included: false },
        { name: "AI-powered insights", included: false },
        { name: "Advanced analytics", included: false },
        { name: "Custom workflows", included: false },
        { name: "API access", included: false },
      ],
      cta: "Get Started Free",
      ctaVariant: "outline" as const,
    },
    {
      name: "Growth",
      description: "For growing businesses with multiple solution needs",
      monthlyPrice: 99,
      annualPrice: 79,
      popular: true,
      features: [
        { name: "Up to 3 Business Solutions", included: true },
        { name: "Unlimited transactions", included: true },
        { name: "Advanced reporting & analytics", included: true },
        { name: "Priority support", included: true },
        { name: "Custom templates & workflows", included: true },
        { name: "AI-powered insights", included: true },
        { name: "Cross-solution analytics", included: true },
        { name: "API access", included: true },
        { name: "Integration support", included: true },
        { name: "Advanced security features", included: true },
      ],
      cta: "Start Free Trial",
      ctaVariant: "default" as const,
    },
    {
      name: "Enterprise",
      description: "Complete business platform for large organizations",
      monthlyPrice: null,
      annualPrice: null,
      popular: false,
      features: [
        { name: "All Business Solutions", included: true },
        { name: "Unlimited everything", included: true },
        { name: "Custom integrations", included: true },
        { name: "Dedicated account manager", included: true },
        { name: "SLA guarantees", included: true },
        { name: "Advanced security & compliance", included: true },
        { name: "Training & onboarding", included: true },
        { name: "White-label options", included: true },
        { name: "Custom development", included: true },
        { name: "24/7 phone support", included: true },
      ],
      cta: "Contact Sales",
      ctaVariant: "outline" as const,
    },
  ]

  const faqs = [
    {
      question: "Can I change plans at any time?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing adjustments.",
    },
    {
      question: "Is there a setup fee?",
      answer: "No, there are no setup fees for any of our plans. You can get started immediately after signing up.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, ACH transfers, and can arrange invoicing for Enterprise customers.",
    },
    {
      question: "Do you offer discounts for non-profits?",
      answer:
        "Yes, we offer special pricing for qualified non-profit organizations. Contact our sales team for more information.",
    },
    {
      question: "What happens to my data if I cancel?",
      answer:
        "You can export all your data at any time. After cancellation, we retain your data for 90 days before permanent deletion.",
    },
    {
      question: "Is training included?",
      answer:
        "Basic training resources are included with all plans. Enterprise customers receive dedicated onboarding and training sessions.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">Simple, Scalable Pricing</h1>
              <p className="text-xl text-muted-foreground text-balance mb-8">
                Start with one solution and expand as your business grows. Pay only for what you use.
              </p>

              {/* Billing Toggle */}
              <div className="flex items-center justify-center space-x-4 mb-12">
                <span className={`text-sm ${!isAnnual ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                  Monthly
                </span>
                <button
                  onClick={() => setIsAnnual(!isAnnual)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    isAnnual ? "bg-primary" : "bg-muted"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      isAnnual ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
                <span className={`text-sm ${isAnnual ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                  Annual
                </span>
                {isAnnual && (
                  <Badge variant="secondary" className="ml-2">
                    Save 20%
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`relative ${plan.popular ? "border-primary shadow-lg scale-105" : ""}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary text-primary-foreground px-4 py-1">
                        <Star className="w-3 h-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-8">
                    <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                    <CardDescription className="text-base mb-6">{plan.description}</CardDescription>

                    <div className="mb-4">
                      {plan.monthlyPrice === null ? (
                        <div className="text-4xl font-bold">Custom</div>
                      ) : plan.monthlyPrice === 0 ? (
                        <div className="text-4xl font-bold">Free</div>
                      ) : (
                        <div>
                          <span className="text-4xl font-bold">${isAnnual ? plan.annualPrice : plan.monthlyPrice}</span>
                          <span className="text-muted-foreground">/month</span>
                          {isAnnual && plan.monthlyPrice > 0 && (
                            <div className="text-sm text-muted-foreground mt-1">
                              <span className="line-through">${plan.monthlyPrice}/month</span>
                              <span className="text-green-600 ml-2">
                                Save ${(plan.monthlyPrice - plan.annualPrice!) * 12}/year
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <li key={feature.name} className="flex items-center">
                          {feature.included ? (
                            <Check className="h-4 w-4 text-green-600 mr-3 flex-shrink-0" />
                          ) : (
                            <X className="h-4 w-4 text-muted-foreground mr-3 flex-shrink-0" />
                          )}
                          <span className={`text-sm ${feature.included ? "" : "text-muted-foreground"}`}>
                            {feature.name}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Button className="w-full" variant={plan.ctaVariant} asChild>
                      <Link href="/contact">
                        {plan.cta}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-4">
                All plans include 14-day free trial • No setup fees • Cancel anytime
              </p>
              <Button variant="ghost" asChild>
                <Link href="/contact">Need a custom solution? Contact our sales team</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Frequently Asked Questions</h2>
                <p className="text-xl text-muted-foreground text-balance">
                  Everything you need to know about our pricing and plans
                </p>
              </div>

              <div className="space-y-6">
                {faqs.map((faq, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg mb-3">{faq.question}</h3>
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">Ready to get started?</h2>
              <p className="text-xl opacity-90 text-balance mb-8">
                Join thousands of companies already using aiviox to streamline their business operations.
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
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
