import type { ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

type TextLinkVariant = 'subtle' | 'highlight'

type TextLinkProps = LinkProps & {
  variant?: TextLinkVariant
  icon?: ReactNode
}

const variantClasses: Record<TextLinkVariant, string> = {
  subtle: 'text-sm text-off-white underline',
  highlight: 'gap-3 text-base text-highlight-green hover:underline',
}

export function TextLink({ variant = 'subtle', icon, children, className = '', ...props }: TextLinkProps) {
  return (
    <Link
      className={`inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight-green ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
      {icon}
    </Link>
  )
}
