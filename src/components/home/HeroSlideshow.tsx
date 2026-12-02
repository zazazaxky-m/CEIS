'use client'

import { Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import Image from 'next/image'
import { useEffect, useState, type ReactNode } from 'react'

import { cn } from '@/lib/cn'

export type Slide = { src: string; caption: string; position?: string }

const SLIDE_MS = 7000

type Props = {
  slides: Slide[]
  labels: { pause: string; play: string; goTo: string[] }
  children: ReactNode
}

/**
 * Full-bleed photo slideshow (photos and captions come from the CMS): slow
 * Ken Burns zoom + crossfade, captions in HTML. Autoplay stops for reduced
 * motion, on hover/focus, or when the visitor presses pause. Without photos
 * the hero falls back to a plain maroon background. The section grows with its
 * content (min-height, not a fixed height), so text never slides under the header.
 */
export function HeroSlideshow({ slides, labels, children }: Props) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const reduce = useReducedMotion()
  const count = slides.length
  const running = count > 1 && !paused && !hovered && !reduce
  const current = count ? Math.min(index, count - 1) : 0

  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), SLIDE_MS)
    return () => clearTimeout(t)
  }, [index, running, count])

  return (
    <section
      aria-roledescription="carousel"
      className="relative isolate -mt-16 flex min-h-[600px] items-end overflow-hidden bg-[#2a0a0f] text-white sm:min-h-[680px] lg:min-h-[92svh]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      {slides.map((s, i) => (
        <div
          key={`${s.src}-${i}`}
          aria-hidden={i !== current}
          className={cn(
            'absolute inset-0 -z-20 transition-opacity duration-[1400ms] ease-out',
            i === current ? 'opacity-100' : 'opacity-0',
          )}
        >
          {/* key restarts the Ken Burns animation each time a slide becomes active */}
          <div key={i === current ? `on-${current}` : 'off'} className={cn('absolute inset-0', i === current && 'animate-kenburns')}>
            <Image
              src={s.src}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: s.position ?? '50% 50%' }}
            />
          </div>
        </div>
      ))}

      {/* legibility: dark from the bottom-left, a touch of brand maroon */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-black/45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#3a0a0e]/70 via-transparent to-transparent" />

      <div className="relative w-full">{children}</div>

      {/* caption + controls */}
      {count ? (
        <div className="absolute right-4 bottom-5 left-4 flex items-end justify-between gap-4 sm:right-6 sm:left-auto sm:justify-end lg:right-[max(1.5rem,calc((100vw-75rem)/2+1.5rem))]">
          <p className="max-w-[28ch] text-right text-[13px] text-white/75" aria-live="polite">
            {slides[current]?.caption}
          </p>
          {count > 1 ? (
            <div className="flex items-center gap-2">
              {slides.map((s, i) => (
                <button
                  key={`${s.src}-${i}`}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={labels.goTo[i]}
                  aria-current={i === current ? 'true' : undefined}
                  className="relative h-1 w-9 overflow-hidden rounded-full bg-white/30"
                >
                  {i === current ? (
                    <span
                      key={`p-${current}-${running}`}
                      className={cn('bg-gold absolute inset-0 origin-left rounded-full', running ? 'animate-progress' : 'scale-x-100')}
                      style={{ ['--slide-ms' as string]: `${SLIDE_MS}ms` }}
                    />
                  ) : null}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? labels.play : labels.pause}
                className="ml-1 grid size-8 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors hover:bg-white/25"
              >
                {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
