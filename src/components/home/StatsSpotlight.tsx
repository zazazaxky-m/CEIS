'use client'

import { useRef, type ComponentPropsWithoutRef, type PointerEvent } from 'react'

import { cn } from '@/lib/cn'

/**
 * Surface of the stats band: a soft gold light follows the mouse over the
 * maroon and turns the diagonal hatching gold around the cursor (styles in
 * globals.css, `.stats-band`). The position goes straight into CSS variables,
 * so moving the mouse never re-renders React. Touch screens see the plain band.
 */
export function StatsSpotlight({ children, className, ...rest }: ComponentPropsWithoutRef<'section'>) {
  const ref = useRef<HTMLElement>(null)

  const follow = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${e.clientX - r.left}px`)
    el.style.setProperty('--spot-y', `${e.clientY - r.top}px`)
  }

  return (
    <section ref={ref} onPointerEnter={follow} onPointerMove={follow} className={cn('stats-band', className)} {...rest}>
      <div aria-hidden className="stats-band__glow" />
      <div aria-hidden className="stats-band__hatch" />
      {children}
    </section>
  )
}
