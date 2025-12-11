import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { VideoShowcase } from "@/components/video-showcase"
import { FeaturesSection } from "@/components/features-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { IntegrationsSection } from "@/components/integrations-section"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <HeroSection />
        <VideoShowcase />
        <FeaturesSection />
        <HowItWorksSection />
        <IntegrationsSection />
      </main>
      <SiteFooter />
    </div>
  )
}
