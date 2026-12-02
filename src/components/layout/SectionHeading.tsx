import type { ReactNode } from 'react'

import { BlurFade } from '@/components/ui/BlurFade'
import { cn } from '@/lib/cn'

type Props = {
  title: string
  subtitle?: ReactNode
  id?: string
  className?: string
  /** right-aligned action, e.g. "All news" */
  action?: ReactNode
}

export function SectionHeading({ title, subtitle, id, className, action }: Props) {
  return (
    <div className={cn('flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between', className)}>
      <BlurFade className="max-w-2xl">
        <span aria-hidden className="bg-gold mb-5 block h-[3px] w-10 rounded-full" />
        <h2 id={id} className="font-display text-[2.4rem] leading-[1.05] text-balance sm:text-5xl">
          {title}
        </h2>
        {subtitle ? <p className="text-slate mt-4 text-lg text-pretty">{subtitle}</p> : null}
      </BlurFade>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

/** Text link with an underline that grows on hover. */
export function MoreLink({ children, className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'text-brand inline-flex items-center gap-2 text-[15px] font-semibold',
        '[background:linear-gradient(var(--gold),var(--gold))_0_100%/0_2px_no-repeat] pb-0.5 transition-[background-size] duration-300 hover:[background-size:100%_2px]',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
