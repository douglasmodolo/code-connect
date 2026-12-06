import type { ComponentProps } from 'react'
import { Icon } from '../Icon/Icon'

type CheckboxProps = Omit<ComponentProps<'input'>, 'type'> & {
  label: string
}

export function Checkbox({ label, className = '', ...props }: CheckboxProps) {
  return (
    <label className={`inline-flex cursor-pointer items-center gap-2 text-sm text-medium-gray ${className}`}>
      <input type="checkbox" className="peer sr-only" {...props} />
      {/* Caixa visual: o input nativo fica escondido, mas continua acessível */}
      <span className="flex size-7 items-center justify-center rounded border-2 border-medium-gray peer-checked:[&>*]:visible peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-highlight-green [&>*]:invisible">
        <Icon name="check" size={16} />
      </span>
      {label}
    </label>
  )
}
