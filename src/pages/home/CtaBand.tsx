import { Link } from 'react-router-dom'
import { PenTool } from 'lucide-react'
import { Postmark } from '@/components/brand/Postmark'
import { WavyLines } from '@/components/brand/WavyLines'
import { Reveal } from '@/components/layout/Reveal'
import { Button } from '@/components/ui/button'
import { TRIP } from '@/data/trip'

/** Blue band: slowly turning postmark, cancellation waves, the last call to action. */
export function CtaBand() {
  return (
    <Reveal aria-labelledby="cta-h" className="mx-auto max-w-[1320px] px-5 py-[88px] md:px-10">
      <div className="relative overflow-hidden rounded-[28px] bg-blue px-6 py-12 text-white sm:px-14 sm:py-16">
        <div className="absolute -top-10 -right-14 scale-[.6] opacity-70 lg:top-[50px] lg:right-[70px] lg:scale-100 lg:opacity-100">
          <Postmark
            tone="white"
            animate="spin"
            size={180}
            rotate={0}
            opacity={0.75}
            top="Postmark"
            middle="Bon voyage"
            bottom="since 2027"
          />
        </div>
        <WavyLines className="absolute right-5 bottom-[60px] h-[58px] w-[380px] max-w-[70%] text-white opacity-45" />
        <h2 id="cta-h" className="relative max-w-[760px] text-d1">
          Where are you going <em>next?</em>
        </h2>
        <p className="relative mt-[18px] max-w-[520px] text-lg text-white/80">
          Your first trip is free. Bring your friends, it’s more fun with votes.
        </p>
        <div className="relative mt-7 flex flex-wrap gap-2.5">
          <Button asChild size="lg" className="bg-white text-blue hover:bg-blue-soft">
            <Link to="/#plan">
              <PenTool className="size-[18px]" aria-hidden />
              Draft a trip
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10"
          >
            <Link to={`/trip/${TRIP.id}`}>See an example plan</Link>
          </Button>
        </div>
      </div>
    </Reveal>
  )
}
