import { cn } from '@/utils'

export function Input({ label, id, className, ...rest }) {
  return (
    <label className={cn('field', className)} htmlFor={id}>
      {label ? <span className="field__label">{label}</span> : null}
      <input id={id} className="field__input" {...rest} />
    </label>
  )
}
