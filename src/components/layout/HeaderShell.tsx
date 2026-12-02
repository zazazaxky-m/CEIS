'use client'

import { useSyncExternalStore, type ReactNode } from 'react'

import { usePathname } from '@/i18n/navigation'

const subscribe = (cb: () => void) => {
  window.addEventListener('scroll', cb, { passive: true })
  return () => window.removeEventListener('scroll', cb)
}

/**
 * On the home page the header floats transparently over the hero photo and
 * turns solid once the visitor scrolls; everywhere else it is always solid.
 * Children style themselves with `group-data-[overlay=true]/header:` variants.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 24,
    () => false,
  )
  const overlay = pathname === '/' && !scrolled

  return (
    <header
      id="top"
      data-overlay={overlay}
      className="group/header sticky top-0 z-50 border-b transition-[background-color,border-color,color,box-shadow] duration-300 data-[overlay=false]:border-line data-[overlay=false]:bg-paper/95 data-[overlay=false]:shadow-[0_1px_12px_rgba(0,0,0,0.04)] data-[overlay=false]:backdrop-blur-md data-[overlay=true]:border-white/15 data-[overlay=true]:bg-transparent data-[overlay=true]:text-white"
    >
      {children}
    </header>
  )
}
