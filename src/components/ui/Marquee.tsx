// Adapted from Magic UI "marquee" (https://magicui.design/r/marquee.json).
import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cn } from '@/lib/cn'

interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
  reverse?: boolean
  pauseOnHover?: boolean
  children: ReactNode
  repeat?: number
}

export function Marquee({ className, reverse = false, pauseOnHover = false, children, repeat = 2, ...props }: MarqueeProps) {
  return (
    <div {...props} className={cn('group flex gap-(--gap) overflow-hidden [--duration:60s] [--gap:1rem]', className)}>
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 ? true : undefined}
          className={cn('animate-marquee flex shrink-0 flex-row justify-around gap-(--gap)', {
            'group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]': pauseOnHover,
            '[animation-direction:reverse]': reverse,
          })}
        >
          {children}
        </div>
      ))}
    </div>
  )
}
