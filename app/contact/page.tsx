"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, CheckCircle, Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    suppliers: "",
    message: "",
  })

  const availableDates = [
    "2024-01-15",
    "2024-01-16",
    "2024-01-17",
    "2024-01-18",
    "2024-01-19",
    "2024-01-22",
    "2024-01-23",
  ]

  const availableTimes = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // API_PLACEHOLDER: POST /api/v1/demo-requests
      // const response = await fetch('/api/v1/demo-requests', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify({
      //     ...formData,
      //     selectedDate,
      //     selectedTime,
      //     timestamp: new Date().toISOString()
      //   })
      // });

      // if (!response.ok) {
      //   throw new Error('Failed to submit demo request');
      // }

      // const result = await response.json();
      console.log("[v0] Demo request API placeholder - replace with Spring Boot endpoint", {
        ...formData,
        selectedDate,
        selectedTime,
      })

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setFormSubmitted(true)
    } catch (error) {
      console.error("[v0] Error submitting demo request:", error)
      // Handle error state here
    } finally {
      setIsSubmitting(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (formSubmitted) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="py-20">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h1 className="text-3xl font-bold mb-4">Thank you for your interest!</h1>
              <p className="text-xl text-muted-foreground mb-8">
                We've received your demo request and will contact you within 24 hours to confirm your appointment.
              </p>
              <div className="bg-card border rounded-lg p-6 mb-8">
                <h3 className="font-semibold mb-2">Your Demo Details:</h3>
                <p className="text-muted-foreground">
                  {selectedDate && formatDate(selectedDate)} at {selectedTime}
                </p>
              </div>
              <Button asChild>
                <a href="/">Return to Homepage</a>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-primary/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">Book Your Demo</h1>
              <p className="text-xl text-muted-foreground text-balance mb-8">
                See aiviox in action with a personalized demo tailored to your business needs. Our experts will show you
                how to streamline your procurement process.
              </p>

              <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  30-minute session
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  We respond within 24 hours
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form and Calendar */}
        <section className="py-20">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-2xl">Tell us about your business</CardTitle>
                  <CardDescription>Help us prepare a demo that's relevant to your specific needs</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className="bg-input border-border/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className="bg-input border-border/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-input border-border/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company">Company Name *</Label>
                      <Input
                        id="company"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="bg-input border-border/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="suppliers">Number of Suppliers</Label>
                      <Select onValueChange={(value) => setFormData({ ...formData, suppliers: value })}>
                        <SelectTrigger className="bg-input border-border/50">
                          <SelectValue placeholder="Select range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-10">1-10 suppliers</SelectItem>
                          <SelectItem value="11-50">11-50 suppliers</SelectItem>
                          <SelectItem value="51-100">51-100 suppliers</SelectItem>
                          <SelectItem value="101-500">101-500 suppliers</SelectItem>
                          <SelectItem value="500+">500+ suppliers</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your current procurement challenges or specific features you're interested in..."
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="bg-input border-border/50"
                      />
                    </div>

                    <div className="pt-4">
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full"
                        disabled={!selectedDate || !selectedTime || isSubmitting}
                      >
                        {isSubmitting ? "Booking Demo..." : "Book Demo"}
                      </Button>
                      {(!selectedDate || !selectedTime) && (
                        <p className="text-sm text-muted-foreground mt-2 text-center">
                          Please select a date and time to continue
                        </p>
                      )}
                    </div>
                  </form>
                </CardContent>
              </Card>

              {/* Calendar Widget */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-2xl">Choose your preferred time</CardTitle>
                  <CardDescription>Select a date and time that works best for your schedule</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Date Selection */}
                    <div>
                      <Label className="text-base font-medium mb-3 block">Available Dates</Label>
                      <div className="grid grid-cols-1 gap-2">
                        {availableDates.map((date) => (
                          <button
                            key={date}
                            type="button"
                            onClick={() => setSelectedDate(date)}
                            className={`p-3 text-left rounded-lg border transition-colors ${
                              selectedDate === date
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border/50 hover:border-primary/50 hover:bg-primary/5"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{formatDate(date)}</span>
                              {selectedDate === date && (
                                <Badge variant="default" className="text-xs">
                                  Selected
                                </Badge>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Selection */}
                    {selectedDate && (
                      <div>
                        <Label className="text-base font-medium mb-3 block">Available Times</Label>
                        <div className="grid grid-cols-2 gap-2">
                          {availableTimes.map((time) => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setSelectedTime(time)}
                              className={`p-3 text-center rounded-lg border transition-colors ${
                                selectedTime === time
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-border/50 hover:border-primary/50 hover:bg-primary/5"
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Selected Summary */}
                    {selectedDate && selectedTime && (
                      <div className="bg-card border rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <Calendar className="w-4 h-4 mr-2 text-primary" />
                          <span className="font-medium">Your Demo Appointment</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(selectedDate)} at {selectedTime}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Trust Signals */}
        <section className="py-20 bg-muted/20">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Why choose aiviox?</h2>
                <p className="text-xl text-muted-foreground">
                  Join thousands of companies who trust us with their procurement operations
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">24-Hour Response</h3>
                  <p className="text-sm text-muted-foreground">
                    We respond to all demo requests within 24 hours, guaranteed
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Quick Setup</h3>
                  <p className="text-sm text-muted-foreground">Get up and running in minutes, not weeks</p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Flexible Scheduling</h3>
                  <p className="text-sm text-muted-foreground">Choose a time that works for your busy schedule</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Other ways to reach us</h2>
                <p className="text-xl text-muted-foreground">Prefer to talk directly? We're here to help</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <Card className="text-center border-border/50">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">Email Us</h3>
                    <p className="text-muted-foreground mb-4">Get in touch via email for detailed inquiries</p>
                    <Button variant="outline" asChild>
                      <a href="mailto:sales@aiviox.com">sales@aiviox.com</a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="text-center border-border/50">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">Call Us</h3>
                    <p className="text-muted-foreground mb-4">Speak directly with our sales team</p>
                    <Button variant="outline" asChild>
                      <a href="tel:+1-555-123-4567">+1 (555) 123-4567</a>
                    </Button>
                  </CardContent>
                </Card>

                <Card className="text-center border-border/50">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">Visit Us</h3>
                    <p className="text-muted-foreground mb-4">Stop by our headquarters</p>
                    <Button variant="outline" asChild>
                      <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
                        San Francisco, CA
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
