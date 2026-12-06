import type { ComponentProps } from 'react'

type LabelProps = ComponentProps<'label'>

export function Label({ className = '', ...props }: LabelProps) {
  return <label className={`text-base text-off-white ${className}`} {...props} />
}
