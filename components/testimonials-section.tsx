"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Procurement Director",
      company: "TechCorp Solutions",
      content:
        "ProcurePro has transformed our procurement process. We've reduced processing time by 60% and saved over $200K in the first year.",
      rating: 5,
      avatar: "/professional-woman-headshot.png",
    },
    {
      name: "Michael Chen",
      role: "Supply Chain Manager",
      company: "Global Manufacturing Inc.",
      content:
        "The AI insights feature is incredible. It helped us identify cost-saving opportunities we never would have found manually.",
      rating: 5,
      avatar: "/professional-man-headshot.png",
    },
    {
      name: "Emily Rodriguez",
      role: "Operations Manager",
      company: "Retail Dynamics",
      content:
        "The vendor management tools are exactly what we needed. Our supplier relationships have never been better organized.",
      rating: 5,
      avatar: "/professional-woman-headshot.png",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <section className="py-20">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">Trusted by procurement professionals</h2>
          <p className="text-xl text-muted-foreground text-balance">
            See what our customers have to say about ProcurePro
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <blockquote className="text-xl text-muted-foreground mb-6 italic">
                "{testimonials[currentTestimonial].content}"
              </blockquote>

              <div className="flex items-center justify-center space-x-4">
                <img
                  src={testimonials[currentTestimonial].avatar || "/placeholder.svg"}
                  alt={testimonials[currentTestimonial].name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="text-left">
                  <div className="font-semibold">{testimonials[currentTestimonial].name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonials[currentTestimonial].role} at {testimonials[currentTestimonial].company}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentTestimonial ? "bg-primary" : "bg-muted-foreground/30"
                }`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
