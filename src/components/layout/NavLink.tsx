'use client'

import type { ComponentProps } from 'react'

import { Link, usePathname } from '@/i18n/navigation'
import { cn } from '@/lib/cn'

type Props = ComponentProps<typeof Link> & { activeClassName?: string }

/** Link that marks itself as the current page (aria-current) for its section. */
export function NavLink({ href, className, activeClassName, ...props }: Props) {
  const pathname = usePathname()
  const target = typeof href === 'string' ? href : href.pathname
  const active = target === '/' ? pathname === '/' : pathname === target || pathname.startsWith(`${target}/`)
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(className, active && activeClassName)}
      {...props}
    />
  )
}
