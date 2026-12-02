'use client'

// Adapted from Magic UI "number-ticker" (https://magicui.design/r/number-ticker.json):
// locale-aware formatting, the final value is server-rendered (correct without
// JavaScript and for screen readers) and the count-up starts when it scrolls into view.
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
    // the server rendered the final value; count up to it from zero
    motionValue.jump(0)
    spring.jump(0)
    if (ref.current) ref.current.textContent = fmt.format(0)
    const t = setTimeout(() => motionValue.set(value), delay * 1000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value, delay, motionValue, spring])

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
