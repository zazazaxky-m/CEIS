import { NumberTicker } from '@/components/ui/NumberTicker'

/**
 * One figure in the stats band. On hover the number rises into gold, a gold
 * line draws down its divider and a small diamond slides in before the label;
 * the other figures step back (globals.css, `.stats-cells`).
 */
export function StatCell({ value, label, delay, divider }: { value: number; label: string; delay: number; divider: boolean }) {
  return (
    <div className="group/stat relative cursor-default px-2 py-3 transition-opacity duration-500 ease-out lg:px-8 lg:first:pl-0">
      {divider ? (
        <>
          <span aria-hidden className="bg-gold/35 absolute inset-y-0 left-0 hidden w-px lg:block" />
          <span
            aria-hidden
            className="bg-gold-light absolute inset-y-0 left-0 hidden w-px origin-top scale-y-0 transition-transform duration-700 ease-out group-hover/stat:scale-y-100 lg:block"
          />
        </>
      ) : null}
      <NumberTicker
        value={value}
        delay={delay}
        className="font-display group-hover/stat:text-gold-light text-5xl leading-none transition-[color,transform] duration-500 ease-out group-hover/stat:-translate-y-1 sm:text-6xl"
      />
      <p className="text-gold-light relative mt-2 text-[15px] transition-transform duration-500 ease-out group-hover/stat:translate-x-3.5">
        <span
          aria-hidden
          className="bg-gold-light absolute top-3 -left-3.5 size-1.5 -translate-y-1/2 scale-0 rotate-45 rounded-[1px] transition-transform duration-500 ease-out group-hover/stat:scale-100"
        />
        {label}
      </p>
    </div>
  )
}
