export function SocialProof() {
  const companies = [
    { name: "Acme Corp", logo: "AC" },
    { name: "TechFlow", logo: "TF" },
    { name: "DataSync", logo: "DS" },
    { name: "CloudNine", logo: "C9" },
    { name: "InnovateLabs", logo: "IL" },
  ]

  return (
    <section className="py-12 px-4 border-y bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-sm text-muted-foreground mb-8">TRUSTED BY TEAMS AT</p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {companies.map((company) => (
            <div key={company.name} className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
              <div className="w-10 h-10 rounded-lg bg-foreground/10 flex items-center justify-center">
                <span className="font-bold text-sm">{company.logo}</span>
              </div>
              <span className="font-semibold text-lg">{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
