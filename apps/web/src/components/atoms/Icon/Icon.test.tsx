import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Icon } from './Icon'

describe('Icon', () => {
  it('renders an image icon hidden from assistive technology', () => {
    const { container } = render(<Icon name="github" size={32} />)
    const icon = container.querySelector('[data-icon="github"]')

    expect(icon).toBeInTheDocument()
    expect(icon).toHaveAttribute('aria-hidden', 'true')
    expect(icon).toHaveAttribute('height', '32')
  })

  it('renders the arrow as an inline svg', () => {
    const { container } = render(<Icon name="arrow-forward" />)

    expect(container.querySelector('svg[data-icon="arrow-forward"]')).toBeInTheDocument()
  })
})
