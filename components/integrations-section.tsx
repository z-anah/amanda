export function IntegrationsSection() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl">Integrates With Your Systems</h2>

        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
          <div className="flex items-center justify-center h-24 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
            <img src="/images/procore-vector-logo.png" alt="Procore" className="h-20 w-auto object-contain" />
          </div>
          <div className="flex items-center justify-center h-24 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
            <img src="/images/netsuite-logo-hi-res.png" alt="NetSuite" className="h-20 w-auto object-contain" />
          </div>
          <div className="flex items-center justify-center h-24 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
            <img src="/images/sage.png" alt="Sage" className="h-20 w-auto object-contain" />
          </div>
        </div>
      </div>
    </section>
  )
}
