import type { ComponentProps } from 'react'

import { cn } from '@/lib/cn'

export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-[75rem] px-4 sm:px-6', className)} {...props} />
}
