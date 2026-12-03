import type { ComponentProps } from 'react'
import { normalizePlate } from '../lib/plate'

type PlateInputProps = Omit<ComponentProps<'input'>, 'onChange' | 'value'> & {
  value: string
  onChange: (value: string) => void
  invalid?: boolean
}

export function PlateInput({ value, onChange, invalid, ...props }: PlateInputProps) {
  return (
    <div
      className={[
        'flex h-16 items-stretch overflow-hidden rounded-xl border-2 bg-white transition-colors',
        'focus-within:ring-4 dark:bg-zinc-900',
        invalid
          ? 'border-red-500 focus-within:ring-red-500/15'
          : 'border-zinc-900 focus-within:ring-zinc-900/10 dark:border-zinc-200 dark:focus-within:ring-zinc-200/15',
      ].join(' ')}
    >
      <div
        aria-hidden
        className="flex w-12 shrink-0 flex-col items-center justify-center gap-1 border-r-2 border-inherit"
      >
        <span className="size-4 rounded-full bg-red-600 ring-2 ring-yellow-400 ring-inset" />
        <span className="text-[10px] font-bold tracking-wider">KG</span>
      </div>
      <input
        {...props}
        value={value}
        onChange={(event) => onChange(normalizePlate(event.target.value))}
        aria-invalid={invalid || undefined}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        className="w-full min-w-0 bg-transparent px-4 font-plate text-2xl font-semibold tracking-[0.2em] uppercase outline-none placeholder:text-zinc-300 dark:placeholder:text-zinc-700"
      />
    </div>
  )
}
