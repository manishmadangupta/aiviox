"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileText, CheckCircle, Brain } from "lucide-react"
import { useEffect, useState } from "react"

export function FeaturesSection() {
  const [featuresData, setFeaturesData] = useState([
    {
      icon: Users,
      title: "Vendor Management",
      description:
        "Centralize vendor information, track performance metrics, and manage relationships with automated workflows.",
    },
    {
      icon: FileText,
      title: "Purchase Orders",
      description:
        "Create, approve, and track purchase orders with customizable approval workflows and real-time status updates.",
    },
    {
      icon: CheckCircle,
      title: "Invoice Matching",
      description: "Automatically match invoices to purchase orders and receipts with AI-powered three-way matching.",
    },
    {
      icon: Brain,
      title: "AI Insights",
      description: "Get intelligent recommendations for cost savings, supplier optimization, and demand forecasting.",
    },
  ])

  useEffect(() => {
    // TODO: Replace with actual API call to Spring Boot backend
    // Example: fetchFeaturesFromAPI()
    const fetchFeaturesFromAPI = async () => {
      try {
        // API_PLACEHOLDER: GET /api/v1/features
        // const response = await fetch('/api/v1/features', {
        //   method: 'GET',
        //   headers: {
        //     'Content-Type': 'application/json',
        //     'Authorization': `Bearer ${token}`
        //   }
        // });
        // const data = await response.json();
        // setFeaturesData(data.features);
        console.log("[v0] Features API placeholder - replace with Spring Boot endpoint")
      } catch (error) {
        console.error("[v0] Error fetching features:", error)
      }
    }
  }, [])

  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
            Everything you need to manage procurement
          </h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Powerful features designed to streamline your entire procurement workflow
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuresData.map((feature) => (
            <Card
              key={feature.title}
              className="text-center hover:shadow-lg transition-all duration-300 hover:shadow-primary/10 border-border/50"
            >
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
  )
}
