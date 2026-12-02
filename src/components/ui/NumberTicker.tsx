'use client'

// Adapted from Magic UI "number-ticker" (https://magicui.design/r/number-ticker.json):
// locale-aware formatting and the final value is server-rendered, so the
// number is correct without JavaScript and for screen readers.
import { useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useLocale } from 'next-intl'
import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react'

import { cn } from '@/lib/cn'

interface NumberTickerProps extends ComponentPropsWithoutRef<'span'> {
  value: number
  delay?: number
}

export function NumberTicker({ value, delay = 0, className, ...props }: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const locale = useLocale()
  const reduce = useReducedMotion()
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { damping: 40, stiffness: 90 })
  const inView = useInView(ref, { once: true, margin: '0px' })
  const fmt = new Intl.NumberFormat(locale)

  useEffect(() => {
    if (!inView || reduce) return
    if (ref.current) ref.current.textContent = fmt.format(0)
    const t = setTimeout(() => motionValue.set(value), delay * 1000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value, delay, motionValue])

  useEffect(
    () =>
      spring.on('change', (latest) => {
        if (ref.current) ref.current.textContent = fmt.format(Math.round(latest))
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spring, locale],
  )

  return (
    <span ref={ref} className={cn('inline-block tabular-nums', className)} {...props}>
      {fmt.format(value)}
    </span>
  )
}
