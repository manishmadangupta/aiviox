import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, TrendingUp, FileText, Scan, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function FeaturesPage() {
  const features = [
    {
      icon: Users,
      title: "Vendor Management",
      description:
        "Centralize all your supplier information in one comprehensive platform. Track vendor performance with detailed scorecards, manage contracts and certifications, and maintain complete audit trails. Our intelligent vendor database helps you identify the best suppliers for each category while ensuring compliance with your procurement policies.",
      image: "/vendor-management-detailed-interface.jpg",
      benefits: [
        "Centralized vendor database with 360° supplier profiles",
        "Performance scorecards and KPI tracking",
        "Contract management with automated renewals",
        "Compliance monitoring and certification tracking",
      ],
    },
    {
      icon: TrendingUp,
      title: "Demand Forecasting",
      description:
        "Leverage AI-powered analytics to predict future demand patterns and optimize your inventory levels. Our machine learning algorithms analyze historical data, seasonal trends, and market conditions to provide accurate forecasts that help you avoid stockouts while minimizing carrying costs.",
      image: "/demand-forecasting-analytics-dashboard.jpg",
      benefits: [
        "AI-powered demand prediction with 95% accuracy",
        "Seasonal trend analysis and market insights",
        "Automated reorder point calculations",
        "Integration with ERP and inventory systems",
      ],
    },
    {
      icon: FileText,
      title: "Automated PO Creation",
      description:
        "Streamline your purchase order process with intelligent automation. Set up approval workflows, configure spending limits, and let our system automatically generate POs based on inventory levels and demand forecasts. Reduce manual work while maintaining full control over your procurement process.",
      image: "/automated-po-creation-workflow.jpg",
      benefits: [
        "Smart PO generation based on inventory levels",
        "Customizable approval workflows and spending limits",
        "Bulk ordering and consolidated shipments",
        "Real-time status tracking and notifications",
      ],
    },
    {
      icon: Scan,
      title: "Invoice OCR",
      description:
        "Transform paper invoices into digital data instantly with our advanced OCR technology. Automatically extract key information, match invoices to purchase orders, and flag discrepancies for review. Reduce data entry errors and accelerate your accounts payable process.",
      image: "/invoice-ocr-processing-interface.jpg",
      benefits: [
        "99.5% accuracy in data extraction from invoices",
        "Automatic three-way matching (PO, receipt, invoice)",
        "Exception handling and discrepancy alerts",
        "Integration with accounting systems",
      ],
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
              <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">
                Powerful Features for Modern Procurement
              </h1>
              <p className="text-xl text-muted-foreground text-balance mb-8">
                Discover how ProcurePro's comprehensive feature set can transform your procurement operations and drive
                significant cost savings across your organization.
              </p>
              <Button size="lg" asChild>
                <Link href="/contact">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Detail Sections */}
        {features.map((feature, index) => (
          <section key={feature.title} className={`py-20 ${index % 2 === 1 ? "bg-muted/30" : ""}`}>
            <div className="container">
              <div
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
              >
                {/* Text Content */}
                <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold">{feature.title}</h2>
                  </div>

                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{feature.description}</p>

                  <div className="space-y-4 mb-8">
                    <h3 className="text-xl font-semibold">Key Benefits:</h3>
                    <ul className="space-y-3">
                      {feature.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                          <span className="text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button variant="outline" size="lg" asChild>
                    <Link href="/contact">Learn More</Link>
                  </Button>
                </div>

                {/* Image/Screenshot */}
                <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                  <Card className="overflow-hidden shadow-lg">
                    <CardContent className="p-0">
                      <img
                        src={feature.image || "/placeholder.svg"}
                        alt={`${feature.title} interface`}
                        className="w-full h-auto"
                      />
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">Ready to experience these features?</h2>
              <p className="text-xl opacity-90 text-balance mb-8">
                See how ProcurePro can streamline your procurement process and deliver measurable results for your
                organization.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
                  <Link href="/contact">
                    Book a Demo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                  asChild
                >
                  <Link href="/pricing">View Pricing</Link>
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
