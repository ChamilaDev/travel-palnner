import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh max-w-[1320px] flex-col items-start justify-center gap-5 px-10 py-16">
      <p className="mono-label text-orange">404 · Return to sender</p>
      <h1 className="text-d1">
        Lost the <em className="text-blue">map.</em>
      </h1>
      <p className="max-w-md text-ink-2">This page isn’t on any route we drew. Head back and start from the beginning.</p>
      <Button asChild size="lg">
        <Link to="/">Back to Postmark</Link>
      </Button>
    </main>
  )
}
