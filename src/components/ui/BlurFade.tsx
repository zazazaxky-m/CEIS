'use client'

// Adapted from Magic UI "blur-fade" (https://magicui.design/r/blur-fade.json):
// respects prefers-reduced-motion and defaults to revealing on scroll.
import { motion, useInView, useReducedMotion, type MotionProps } from 'motion/react'
import { useRef, type ReactNode } from 'react'

interface BlurFadeProps extends MotionProps {
  children: ReactNode
  className?: string
  duration?: number
  delay?: number
  offset?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  inView?: boolean
  blur?: string
}

export function BlurFade({
  children,
  className,
  duration = 0.5,
  delay = 0,
  offset = 14,
  direction = 'up',
  inView = true,
  blur = '6px',
  ...props
}: BlurFadeProps) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '-60px' })
  const reduce = useReducedMotion()
  const show = !inView || seen
  const axis = direction === 'left' || direction === 'right' ? 'x' : 'y'
  const from = direction === 'right' || direction === 'down' ? -offset : offset

  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      ref={ref}
      initial={{ [axis]: from, opacity: 0, filter: `blur(${blur})` }}
      animate={show ? { [axis]: 0, opacity: 1, filter: 'blur(0px)' } : undefined}
      transition={{ delay: 0.04 + delay, duration, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}
