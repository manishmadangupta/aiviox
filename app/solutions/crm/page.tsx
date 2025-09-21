import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, MessageSquare, BarChart3, Zap, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function CRMPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-primary/5" />
          <div className="container relative">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="mb-6" variant="secondary">
                Coming Soon
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance mb-6">
                Customer Relationship Management
              </h1>
              <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
                Manage customer relationships, track sales pipelines, and automate marketing campaigns with aiviox CRM -
                coming to the platform soon.
              </p>
              <Button asChild size="lg">
                <Link href="/contact">
                  Get Notified When Available
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Planned CRM Features</h2>
              <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
                Everything you'll need to manage customer relationships effectively
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Users,
                  title: "Contact Management",
                  description: "Centralized customer database with detailed contact profiles and interaction history.",
                },
                {
                  icon: BarChart3,
                  title: "Sales Pipeline",
                  description: "Visual sales pipeline with customizable stages and automated follow-ups.",
                },
                {
                  icon: MessageSquare,
                  title: "Marketing Automation",
                  description: "Automated email campaigns, lead nurturing, and customer segmentation.",
                },
                {
                  icon: Zap,
                  title: "Analytics & Reports",
                  description: "Comprehensive sales analytics, performance metrics, and forecasting.",
                },
              ].map((feature) => (
                <Card key={feature.title} className="text-center">
                  <CardHeader>
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
