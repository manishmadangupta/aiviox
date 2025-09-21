"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function ProductCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const screenshots = [
    {
      title: "Dashboard Overview",
      image: "/procurement-dashboard-with-charts-and-metrics.jpg",
      description: "Get a complete view of your procurement operations",
    },
    {
      title: "Vendor Management",
      image: "/vendor-management-interface-with-supplier-list.jpg",
      description: "Manage all your suppliers in one centralized location",
    },
    {
      title: "Purchase Orders",
      image: "/purchase-order-creation-form-interface.jpg",
      description: "Create and track purchase orders with ease",
    },
    {
      title: "Analytics & Reports",
      image: "/procurement-analytics-dashboard-with-graphs.jpg",
      description: "Make data-driven decisions with powerful insights",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % screenshots.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length)
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">See ProcurePro in action</h2>
          <p className="text-xl text-muted-foreground text-balance">
            Explore our intuitive interface designed for modern procurement teams
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                <img
                  src={screenshots[currentSlide].image || "/placeholder.svg"}
                  alt={screenshots[currentSlide].title}
                  className="w-full h-auto"
                />

                <Button
                  variant="outline"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur"
                  onClick={prevSlide}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur"
                  onClick={nextSlide}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">{screenshots[currentSlide].title}</h3>
                <p className="text-muted-foreground">{screenshots[currentSlide].description}</p>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center mt-6 space-x-2">
            {screenshots.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentSlide ? "bg-primary" : "bg-muted-foreground/30"
                }`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
