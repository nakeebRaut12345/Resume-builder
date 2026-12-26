import type { ReactNode } from 'react'
import { removeIconClass } from './editorStyles'

export function EditorSection({
  title,
  open,
  onToggle,
  actions,
  children,
}: {
  title: string
  open: boolean
  onToggle: () => void
  actions?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="glass rounded-[18px] px-3 py-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 bg-transparent p-0 text-left"
          aria-expanded={open}
          onClick={onToggle}
        >
          <span
            aria-hidden="true"
            className={`inline-block text-[11px] text-[#3b4252] transition-transform ${
              open ? 'rotate-90' : ''
            }`}
          >
            ▸
          </span>
          <h2 className="m-0 truncate text-sm font-bold tracking-[0.08em] text-[#3b4252] uppercase">
            {title}
          </h2>
        </button>
        {actions ? (
          <div className="flex flex-wrap items-center gap-1.5">{actions}</div>
        ) : null}
      </div>
      {open ? <div className="mt-3">{children}</div> : null}
    </section>
  )
}

export function RemoveIconButton({
  label,
  onClick,
  className = '',
}: {
  label: string
  onClick: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`${removeIconClass} ${className}`.trim()}
      onClick={onClick}
    >
      <svg aria-hidden="true" className="h-3.5 w-3.5" viewBox="0 0 16 16">
        <path
          d="M4 4l8 8M12 4l-8 8"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
      </svg>
    </button>
  )
}
