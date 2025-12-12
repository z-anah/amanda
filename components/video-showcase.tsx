"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PhoneCall, Database, FileText } from "lucide-react"

function RotatingDocumentPairs() {
  const pairs = [
    { doc: "quotes", sys: "ERP" },
    { doc: "purchase orders", sys: "PM" },
    { doc: "invoices", sys: "accounting" },
  ]
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % pairs.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <span className="inline-block px-2 py-0.5 bg-primary/10 rounded font-mono text-sm transition-opacity duration-300 min-w-[145px] text-center">
        {pairs[currentIndex].doc}
      </span>
      <span> and enters it into your </span>
      <span className="inline-block px-2 py-0.5 bg-primary/10 rounded font-mono text-sm transition-opacity duration-300 min-w-[110px] text-center">
        {pairs[currentIndex].sys}
      </span>
    </>
  )
}

function RotatingDocumentTypes() {
  const types = ["startup", "closeout", "pricing", "conformance"]
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % types.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <span className="inline-block px-2 py-0.5 bg-primary/10 rounded font-mono text-sm transition-opacity duration-300 min-w-[110px] text-center">
      {types[currentIndex]}
    </span>
  )
}

function RotatingFormTypes() {
  const types = ["compliance", "work permit", "payment", "safety"]
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % types.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <span className="inline-block px-2 py-0.5 bg-primary/10 rounded font-mono text-sm transition-opacity duration-300 min-w-[120px] text-center">
      {types[currentIndex]}
    </span>
  )
}

const categories = [
  {
    id: "dataentry",
    icon: Database,
    label: "Data Entry",
    title: "Data Entry",
    description: "Receives and enters documents into systems.",
    details: (
      <>
        Receives <RotatingDocumentPairs /> software.
      </>
    ),
    videoUrl: "/sales-automation-dashboard.jpg",
  },
  {
    id: "followups",
    icon: PhoneCall,
    label: "Follow-Ups",
    title: "Follow-Ups",
    description: "No more chasing trades or consultants.",
    details: (
      <>
        Chase down missing <RotatingDocumentTypes /> documents with automatic follow-ups and escalations.
      </>
    ),
    videoUrl: "/images/image.png",
  },
  {
    id: "forms",
    icon: FileText,
    label: "Form Completion",
    title: "Form Completion",
    description: "Populate forms accurately and fast.",
    details: (
      <>
        Automatically fill out <RotatingFormTypes /> forms with project information.
      </>
    ),
    videoUrl: "/marketing-campaign-dashboard.png",
  },
]

export function VideoShowcase() {
  const [activeCategory, setActiveCategory] = useState("dataentry")
  const active = categories.find((c) => c.id === activeCategory) || categories[0]

  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {categories.map((category) => {
            const Icon = category.icon
            const isActive = activeCategory === category.id

            return (
              <Card
                key={category.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  isActive ? "ring-2 ring-primary bg-primary/5" : ""
                }`}
                onClick={() => setActiveCategory(category.id)}
              >
                <div className="p-6 flex items-start gap-4 min-w-[250px]">
                  <div className={`p-2 rounded-lg ${isActive ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1">{category.label}</h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <Card className="overflow-hidden bg-gradient-to-br from-card to-secondary/20">
          <div className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/10">
                  {active.icon && <active.icon className="h-8 w-8 text-primary" />}
                </div>
                <div>
                  <h2 className="text-3xl text-balance">{active.title}</h2>
                  <p className="text-muted-foreground mt-1">{active.details}</p>
                </div>
              </div>
              <Button size="lg" className="bg-primary hover:bg-primary/90 shrink-0">
                Try for free
                {/* ArrowUpRight SVG component */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ml-2 h-4 w-4"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </Button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Workflow Visualization */}
              <Card className="bg-gradient-to-br from-primary/5 to-transparent p-8">
                <div className="space-y-6">
                  {[
                    { icon: "📞", label: "Receive follow-up request" },
                    { label: "Analyze request", indent: true },
                    { icon: "🔍", label: "Search relevant information" },
                    { label: "Compose follow-up message", indent: true },
                    { icon: "✅", label: "Send follow-up" },
                  ].map((step, index) => (
                    <div key={index} className={`flex items-center gap-3 ${step.indent ? "ml-8" : ""}`}>
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-background border border-border">
                        {step.icon ? (
                          <span className="text-lg">{step.icon}</span>
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        )}
                      </div>
                      <span className="text-sm font-medium">{step.label}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Data Entry Interface Preview */}
              <Card className="bg-gradient-to-br from-background to-muted/30 p-6">
                <div className="mb-4 flex items-center justify-between pb-4 border-b">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      {active.icon && <active.icon className="h-4 w-4 text-primary-foreground" />}
                    </div>
                    <span className="font-semibold text-sm">DATA ENTRY AGENT</span>
                  </div>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <span className="text-lg">−</span>
                  </Button>
                </div>

                <div className="space-y-4 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                      {active.icon && <active.icon className="h-3 w-3 text-primary-foreground" />}
                    </div>
                    <div className="bg-muted rounded-lg p-3 max-w-[80%]">
                      <p className="text-sm">Enter change event details</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 flex-row-reverse">
                    <div className="w-6 h-6 rounded-full bg-foreground/10 shrink-0" />
                    <div className="bg-primary/10 rounded-lg p-3 max-w-[80%]">
                      <p className="text-sm">Change event scheduled for tomorrow</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                      {active.icon && <active.icon className="h-3 w-3 text-primary-foreground" />}
                    </div>
                    <div className="bg-muted rounded-lg p-3 max-w-[80%]">
                      <p className="text-sm">Details saved to system</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-4 border-t">
                  <input
                    type="text"
                    placeholder="Enter data"
                    className="flex-1 px-4 py-2 rounded-lg bg-background border border-border text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <Button size="icon" variant="ghost" className="shrink-0">
                    {/* ArrowUpRight SVG component */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="M7 7h10v10" />
                      <path d="M7 17 17 7" />
                    </svg>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  )
}
