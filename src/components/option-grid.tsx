import * as React from 'react'

type Option = { id: string; label: 'A'|'B'|'C'|'D'; text: string }
type Props = {
  options: Option[]
  disabled?: boolean
  selectedId?: string
  onSelect: (id: string) => void
}

export function OptionGrid({ options, disabled, selectedId, onSelect }: Props) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((o) => (
        <button
          key={o.id}
          disabled={disabled}
          onClick={() => onSelect(o.id)}
          className={`rounded-xl border px-4 py-3 text-left transition
             ${disabled ? 'opacity-60 cursor-not-allowed' : 'hover:bg-white/5'}
             ${selectedId === o.id ? 'border-brand bg-brand/10' : 'border-white/10'}`}
        >
          <div className="flex items-start gap-3">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-white/10 text-xs">{o.label}</span>
            <span>{o.text}</span>
          </div>
        </button>
      ))}
    </div>
  )
}
