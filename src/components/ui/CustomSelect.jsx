import { useEffect, useRef, useState } from 'react'

function normalizeOptions(options) {
  if (!options) return []
  return options.map((opt) => {
    if (typeof opt === 'string') return { value: opt, label: opt }
    if (opt && typeof opt === 'object') return { value: opt.value ?? opt, label: opt.label ?? opt.value ?? String(opt) }
    return { value: String(opt), label: String(opt) }
  })
}

export default function CustomSelect({ id, value, onChange, options, className = '', placeholder }) {
  const opts = normalizeOptions(options)
  const [open, setOpen] = useState(false)
  const [highlight, setHighlight] = useState(-1)
  const ref = useRef(null)

  useEffect(() => {
    function onDoc(e) {
      if (!ref.current) return
      if (!ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  useEffect(() => {
    if (!open) setHighlight(-1)
  }, [open])

  const selected = opts.find((o) => o.value === value)

  function toggle() {
    setOpen((v) => !v)
  }

  function handleSelect(option) {
    if (option && option.value !== value) onChange(option.value)
    setOpen(false)
  }

  function onKeyDown(e) {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        setOpen(true)
      }
      return
    }

    if (e.key === 'Escape') {
      setOpen(false)
      return
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlight((h) => Math.min(h + 1, opts.length - 1))
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlight((h) => Math.max(h - 1, 0))
      return
    }
    if (e.key === 'Enter' && highlight >= 0) {
      e.preventDefault()
      handleSelect(opts[highlight])
    }
  }

  return (
    <div ref={ref} className={`relative inline-block w-full ${className}`}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={toggle}
        onKeyDown={onKeyDown}
        className={`h-11 w-full rounded border border-border bg-background px-3 text-left text-sm text-brand-primary outline-none focus:border-brand-primary flex items-center justify-between`}
      >
        <span className={`${selected ? 'text-brand-primary' : 'text-brand-secondaryText'}`}>
          {selected ? selected.label : placeholder}
        </span>
        <svg className="ml-2 h-4 w-4 shrink-0 text-brand-secondaryText" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-labelledby={id}
          tabIndex={-1}
          className="absolute z-50 mt-2 max-h-60 w-full overflow-auto rounded border border-border bg-white py-1 shadow-lg"
          onKeyDown={onKeyDown}
        >
          {opts.map((opt, idx) => {
            const isSelected = opt.value === value
            const isHighlighted = idx === highlight
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlight(idx)}
                onMouseLeave={() => setHighlight(-1)}
                onClick={() => handleSelect(opt)}
                className={`cursor-pointer px-3 py-2 text-sm ${isSelected ? 'font-semibold text-brand-primary' : 'text-brand-primary'} ${isHighlighted ? 'bg-muted' : ''}`}
              >
                {opt.label}
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
