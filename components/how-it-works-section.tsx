"use client"

import { Zap, Wrench, Plug, MessageSquare, Database, Bell, FileText } from "lucide-react"
import { useState } from "react"
import Image from "next/image"

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      number: 1,
      title: "Ready to go",
      description: "Amanda comes pre-trained with core project coordination skills.",
      icon: Zap,
      visual: "pre-trained",
    },
    {
      number: 2,
      title: "Make it yours",
      description: "Send your instructions and examples and we tailor Amanda to your workflow.",
      icon: Wrench,
      visual: "customize",
    },
    {
      number: 3,
      title: "Works in your systems",
      description: "Connect Procore, Sage, NetSuite, or your other tools using our pre-built integrations.",
      icon: Plug,
      visual: "integrations",
    },
    {
      number: 4,
      title: "Work where you work",
      description: "Message Amanda through the channels your team already uses (email, Teams, Slack).",
      icon: MessageSquare,
      visual: "channels",
    },
  ]

  const renderVisual = (visual: string, icon: any) => {
    const Icon = icon

    switch (visual) {
      case "pre-trained":
        return (
          <div className="flex flex-col items-center justify-center gap-8">
            <div className="text-center text-gray-800 font-medium text-lg mb-4">Pre-trained Skills</div>
            <div className="flex items-center justify-center gap-6">
              <div className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center">
                  <Database className="w-10 h-10 text-primary" />
                </div>
                <span className="text-xs text-gray-700 font-medium">Data Entry</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center">
                  <Bell className="w-10 h-10 text-primary" />
                </div>
                <span className="text-xs text-gray-700 font-medium">Follow-ups</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center">
                  <FileText className="w-10 h-10 text-primary" />
                </div>
                <span className="text-xs text-gray-700 font-medium">Forms</span>
              </div>
            </div>
          </div>
        )
      case "customize":
        return (
          <div className="bg-white rounded-2xl shadow-lg p-6 w-80">
            <div className="space-y-4">
              <div className="text-sm font-semibold text-foreground mb-4">Customize Workflows</div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg border border-border">
                  <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                    1
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-medium text-foreground mb-1">Upload Documents</div>
                    <div className="text-xs text-muted-foreground blur-[2px]">Add your procedures and examples</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg border border-border">
                  <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                    2
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-medium text-foreground mb-1">Configure Rules</div>
                    <div className="text-xs text-muted-foreground blur-[2px]">Set approval thresholds and routing</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg border border-border">
                  <div className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                    3
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-medium text-foreground mb-1">Test & Deploy</div>
                    <div className="text-xs text-muted-foreground blur-[2px]">Review and activate workflows</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      case "integrations":
        return (
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center justify-center gap-4">
              <div className="w-24 h-24 rounded-2xl bg-white shadow-lg flex items-center justify-center p-3">
                <Image
                  src="/images/procore-vector-logo.png"
                  alt="Procore"
                  width={100}
                  height={40}
                  className="object-contain max-w-full max-h-full"
                />
              </div>
              <div className="w-24 h-24 rounded-2xl bg-white shadow-lg flex items-center justify-center p-3">
                <Image
                  src="/images/netsuite-logo-hi-res.png"
                  alt="NetSuite"
                  width={100}
                  height={40}
                  className="object-contain max-w-full max-h-full"
                />
              </div>
              <div className="w-24 h-24 rounded-2xl bg-white shadow-lg flex items-center justify-center p-3">
                <Image
                  src="/images/sage.png"
                  alt="Sage"
                  width={100}
                  height={40}
                  className="object-contain max-w-full max-h-full"
                />
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <div className="w-16 h-16 rounded-xl bg-white/70 shadow flex items-center justify-center">
                <Plug className="w-8 h-8 text-primary/60" />
              </div>
              <div className="w-16 h-16 rounded-xl bg-white/70 shadow flex items-center justify-center">
                <Plug className="w-8 h-8 text-primary/60" />
              </div>
              <div className="w-16 h-16 rounded-xl bg-white/70 shadow flex items-center justify-center">
                <Plug className="w-8 h-8 text-primary/60" />
              </div>
              <div className="w-16 h-16 rounded-xl bg-white/70 shadow flex items-center justify-center">
                <Plug className="w-8 h-8 text-primary/60" />
              </div>
            </div>
          </div>
        )
      case "channels":
        return (
          <div className="grid grid-cols-2 gap-4">
            <div className="w-28 h-28 rounded-2xl bg-white shadow-lg flex items-center justify-center p-4">
              <Image src="/images/outlook.jpeg" alt="Outlook" width={80} height={80} className="object-contain" />
            </div>
            <div className="w-28 h-28 rounded-2xl bg-white shadow-lg flex items-center justify-center p-4">
              <Image src="/images/teams.jpeg" alt="Teams" width={80} height={80} className="object-contain" />
            </div>
            <div className="w-28 h-28 rounded-2xl bg-white shadow-lg flex items-center justify-center p-4">
              <Image src="/images/slack.png" alt="Slack" width={80} height={80} className="object-contain" />
            </div>
            <div className="w-28 h-28 rounded-2xl bg-white shadow-lg flex items-center justify-center p-4">
              <MessageSquare className="w-12 h-12 text-primary" />
              <span className="text-xs text-muted-foreground mt-1">SMS</span>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <section id="how-it-works" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-balance">How It Works</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Left side - Visual representation */}
          <div className="rounded-3xl bg-gradient-to-br from-orange-200 via-amber-100 to-orange-100 p-12 md:p-16 flex items-center justify-center min-h-[400px]">
            {renderVisual(steps[activeStep].visual, steps[activeStep].icon)}
          </div>

          {/* Right side - Step list */}
          <div className="space-y-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = index === activeStep

              return (
                <button
                  key={step.number}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-6 rounded-xl border-2 transition-all ${
                    isActive
                      ? "border-primary bg-background shadow-md"
                      : "border-border bg-background/50 hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                        isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div
                        className={`text-sm font-medium mb-1 ${isActive ? "text-primary" : "text-muted-foreground"}`}
                      >
                        {step.number}
                      </div>
                      <h3
                        className={`text-lg md:text-xl mb-2 ${isActive ? "text-foreground" : "text-muted-foreground"}`}
                      >
                        {step.title}
                      </h3>
                      {isActive && <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
