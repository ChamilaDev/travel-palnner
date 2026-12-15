import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'

/** Scrolls to #hash targets after navigation (e.g. /#ideas from another page). */
function HashScroll() {
  const { hash, key } = useLocation()
  useEffect(() => {
    if (!hash) return
    const id = decodeURIComponent(hash.slice(1))
    // Wait a frame so the target page has rendered.
    const raf = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }))
    return () => cancelAnimationFrame(raf)
  }, [hash, key])
  return null
}

export function RootLayout() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
      <HashScroll />
    </>
  )
}
