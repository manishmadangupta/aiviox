"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Users, Truck, BarChart3, MessageSquare, Calendar } from "lucide-react"
import Link from "next/link"

export function SolutionsOverview() {
  const solutions = [
    {
      icon: ShoppingCart,
      title: "Procurement",
      description: "Streamline vendor management, purchase orders, and invoice matching with AI-powered insights.",
      status: "available",
      features: ["Vendor Management", "Purchase Orders", "Invoice Matching", "AI Insights"],
      href: "/solutions/procurement",
    },
    {
      icon: Users,
      title: "CRM",
      description: "Manage customer relationships, track sales pipelines, and automate marketing campaigns.",
      status: "coming-soon",
      features: ["Contact Management", "Sales Pipeline", "Marketing Automation", "Analytics"],
      href: "/solutions/crm",
    },
    {
      icon: Truck,
      title: "Logistics",
      description: "Optimize supply chain operations, track shipments, and manage warehouse inventory.",
      status: "coming-soon",
      features: ["Inventory Management", "Shipment Tracking", "Route Optimization", "Warehouse Management"],
      href: "/solutions/logistics",
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "Get comprehensive business insights with advanced reporting and predictive analytics.",
      status: "coming-soon",
      features: ["Business Intelligence", "Predictive Analytics", "Custom Reports", "Real-time Dashboards"],
      href: "/solutions/analytics",
    },
    {
      icon: MessageSquare,
      title: "Communication",
      description: "Unified communication platform for team collaboration and customer support.",
      status: "coming-soon",
      features: ["Team Chat", "Video Conferencing", "Customer Support", "File Sharing"],
      href: "/solutions/communication",
    },
    {
      icon: Calendar,
      title: "Project Management",
      description: "Plan, track, and deliver projects on time with comprehensive project management tools.",
      status: "coming-soon",
      features: ["Task Management", "Resource Planning", "Time Tracking", "Team Collaboration"],
      href: "/solutions/project-management",
    },
  ]

  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
            All Your Business Solutions in One Platform
          </h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Start with procurement and expand to other business areas as your needs grow
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution) => (
            <Card
              key={solution.title}
              className="hover:shadow-lg transition-all duration-300 hover:shadow-primary/10 border-border/50"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <solution.icon className="h-6 w-6 text-primary" />
                  </div>
                  <Badge variant={solution.status === "available" ? "default" : "secondary"}>
                    {solution.status === "available" ? "Available" : "Coming Soon"}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{solution.title}</CardTitle>
                <CardDescription className="text-base">{solution.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {solution.features.map((feature) => (
                      <Badge key={feature} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    asChild
                    variant={solution.status === "available" ? "default" : "outline"}
                    className="w-full"
                    disabled={solution.status !== "available"}
                  >
                    <Link href={solution.href}>
                      {solution.status === "available" ? "Explore Solution" : "Learn More"}
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
