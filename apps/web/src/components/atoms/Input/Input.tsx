import type { ComponentProps } from 'react'

type InputProps = ComponentProps<'input'>

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded bg-medium-gray px-4 py-2 text-sm text-dark-gray placeholder:text-dark-gray focus:outline-2 focus:outline-highlight-green aria-invalid:outline-2 aria-invalid:outline-red-400 ${className}`}
      {...props}
    />
  )
}
