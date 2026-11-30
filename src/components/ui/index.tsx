import { cloneElement, isValidElement, useId, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'ghost' | 'text'
type Size = 'sm' | 'md' | 'lg'

const styles: Record<Variant, string> = {
  primary:
    'bg-paper text-ink border border-line-light hover:bg-paper-soft',
  outline:
    'bg-transparent text-text border border-line-strong hover:border-line-stronger hover:bg-white/[0.03]',
  ghost: 'bg-transparent text-text border-0 hover:text-text-muted',
  text: 'bg-transparent text-accent-bright border-0 px-0 hover:text-accent',
}

const sizes: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-8 py-4 text-base',
  lg: 'px-12 py-5 text-lg',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
}) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-pill border font-medium transition duration-fast ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 ${styles[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant
  size?: Size
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-pill border font-medium transition duration-fast ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 ${styles[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}

export function Pill({
  active = false,
  className = '',
  children,
}: {
  active?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={`inline-flex items-center rounded-pill border px-5 py-2 text-sm transition duration-base ease-out ${
        active
          ? 'bg-ink text-paper border-ink'
          : 'border-line-strong text-text-muted hover:text-text'
      } ${className}`}
    >
      {children}
    </span>
  )
}

export function Tab({
  id,
  active = false,
  onClick,
  children,
}: {
  id: string
  active?: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      id={id}
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`rounded-pill border px-5 py-2 text-sm transition duration-base ease-out ${
        active
          ? 'bg-ink text-paper border-ink'
          : 'border-line-strong text-text-muted hover:text-text'
      }`}
    >
      {children}
    </button>
  )
}

export function Hairline({ className = '' }: { className?: string }) {
  return <hr className={`border-0 border-t border-line ${className}`} />
}

export function Eyebrow({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p
      className={`font-mono text-xs uppercase tracking-[0.14em] ${className}`}
    >
      {children}
    </p>
  )
}

export function Field({
  label,
  id,
  hint,
  error,
  children,
  ...rest
}: {
  label: string
  id?: string
  hint?: string
  error?: string
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'label'>) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`
  const hintId = `${inputId}-hint`

  const control = children
    ? isValidElement(children)
      ? cloneElement(children, { id: inputId })
      : children
    : (
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className="w-full rounded-control border border-line-strong bg-void px-4 py-3 text-base text-text placeholder-text-faint focus:border-accent focus:outline-none"
          {...rest}
        />
      )

  return (
    <div>
      <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-text-muted">
        {label}
      </label>
      {control}
      {hint ? (
        <p id={hintId} className="mt-2 text-sm text-text-faint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-sm text-signal-critical">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  lead,
  align = 'left',
  tone = 'dark',
}: {
  id?: string
  eyebrow?: string
  title: string
  lead?: string
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
}) {
  const eyebrowColor = tone === 'light' ? 'text-red-700' : 'text-signal-critical'
  const titleColor = tone === 'light' ? 'text-ink' : 'text-text'
  const leadColor = tone === 'light' ? 'text-ink-soft' : 'text-text-muted'
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow ? <Eyebrow className={`mb-4 ${eyebrowColor}`}>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className={`font-sans text-display-md text-balance ${titleColor}`}>{title}</h2>
      {lead ? <p className={`mt-6 text-lg leading-relaxed ${leadColor}`}>{lead}</p> : null}
    </div>
  )
}

export function Grain({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 opacity-[0.035] ${className}`}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E\")",
      }}
    />
  )
}

export function Container({ className = '', children }: { className?: string; children?: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-6 ${className}`}>{children}</div>
}
