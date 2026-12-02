'use client'

import { useState } from 'react'

import { NumberTicker } from '@/components/ui/NumberTicker'

/**
 * One figure in the stats band. Hovering it counts the number up again, lifts
 * it into gold and draws a gold line under the label.
 */
export function StatCell({ value, label, delay }: { value: number; label: string; delay: number }) {
  const [replay, setReplay] = useState(0)

  return (
    <div
      onMouseEnter={() => setReplay((r) => r + 1)}
      className="group/stat border-gold/35 relative cursor-default px-2 py-3 transition-colors duration-300 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 rounded-xl bg-white/0 transition-colors duration-300 group-hover/stat:bg-white/[0.06] lg:inset-x-2 lg:first:-left-2"
      />
      <NumberTicker
        value={value}
        delay={delay}
        replay={replay}
        className="font-display group-hover/stat:text-gold-light relative text-5xl leading-none transition-[color,transform] duration-300 group-hover/stat:-translate-y-1 sm:text-6xl"
      />
      <p className="text-gold-light relative mt-2 text-[15px]">{label}</p>
      <span
        aria-hidden
        className="bg-gold relative mt-3 block h-[2px] w-0 rounded-full transition-[width] duration-500 ease-out group-hover/stat:w-16"
      />
    </div>
  )
}
