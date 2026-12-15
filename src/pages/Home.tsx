import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteNav } from '@/components/layout/SiteNav'
import { CtaBand } from '@/pages/home/CtaBand'
import { FeatureStrip } from '@/pages/home/FeatureStrip'
import { Hero } from '@/pages/home/Hero'
import { HowItWorks } from '@/pages/home/HowItWorks'
import { LiveSample } from '@/pages/home/LiveSample'
import { Marquee } from '@/pages/home/Marquee'
import { TripIdeas } from '@/pages/home/TripIdeas'

export default function Home() {
  return (
    <div className="min-h-svh overflow-x-clip">
      <SiteNav />
      <main>
        <Hero />
        <Marquee />
        <HowItWorks />
        <LiveSample />
        <TripIdeas />
        <FeatureStrip />
        <CtaBand />
      </main>
      <SiteFooter />
    </div>
  )
}
