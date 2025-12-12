import { Bell, Database, FileText } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      number: "1",
      title: "Automated Follow-Ups",
      description:
        "No more chasing trades, consultants, or vendors for missing documentation. Automatically sends reminders, escalates, and logs every touchpoint.",
      icon: Bell,
    },
    {
      number: "2",
      title: "Accurate Data Entry",
      description: "Updates change events, invoices, daily logs, RFIs, and more directly into your systems.",
      icon: Database,
    },
    {
      number: "3",
      title: "Forms Completed in Minutes",
      description:
        "Populate award letters, POs, field work authorizations, safety forms - accurately and within minutes.",
      icon: FileText,
    },
  ]

  return (
    <section id="product" className="py-24 px-4 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-balance font-weight: 300">
            Meet <span className="emphasis">Amanda</span> - Your AI Project Coordinator
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Amanda takes over repetitive project administration that slows your team down. What it does best:
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.number} className="space-y-4">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl md:text-2xl">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
