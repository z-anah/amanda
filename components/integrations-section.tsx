export function IntegrationsSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl">Integrates With Your Systems</h2>

        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
          <div className="flex items-center justify-center h-16 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
            <img src="/procore-construction-software-logo.jpg" alt="Procore" className="h-12 w-auto object-contain" />
          </div>
          <div className="flex items-center justify-center h-16 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
            <img src="/netsuite-erp-logo.jpg" alt="NetSuite" className="h-12 w-auto object-contain" />
          </div>
          <div className="flex items-center justify-center h-16 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
            <img src="/sage-construction-accounting-logo.jpg" alt="Sage" className="h-12 w-auto object-contain" />
          </div>
        </div>

        <p className="text-lg text-muted-foreground">
          Amanda works with the tools <span className="font-serif italic">you already use.</span>
        </p>
      </div>
    </section>
  )
}
