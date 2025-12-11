import { Zap, Wrench, Plug, MessageSquare, ArrowRight } from "lucide-react"

export function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      title: "Ready to go",
      description: "Amanda comes pre-trained with core project coordination skills.",
      icon: Zap,
    },
    {
      number: "2",
      title: "Make it yours",
      description: "Send your instructions and examples and we tailor Amanda to your workflow.",
      icon: Wrench,
    },
    {
      number: "3",
      title: "Works in your systems",
      description: "Connect Procore, Sage, NetSuite, or your other tools using our pre-built integrations.",
      icon: Plug,
    },
    {
      number: "4",
      title: "Work where you work",
      description: "Message Amanda through the channels your team already uses (email, Teams, Slack).",
      icon: MessageSquare,
    },
  ]

  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-balance">How It Works</h2>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={step.number} className="flex items-center gap-4 md:gap-6 flex-1">
                <div className="flex flex-col items-center text-center space-y-4 flex-1">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-primary">Step {step.number}</div>
                    <h3 className="text-lg md:text-xl">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <ArrowRight className="hidden md:block w-6 h-6 text-muted-foreground/40 flex-shrink-0" />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
