import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AuthTemplate } from './AuthTemplate'

describe('AuthTemplate', () => {
  it('renders the responsive banner and its children', () => {
    const { container } = render(
      <AuthTemplate
        banner={{ desktop: 'desktop.png', tablet: 'tablet.png', mobile: 'mobile.png', alt: 'Banner de teste' }}
      >
        <p>Conteúdo do formulário</p>
      </AuthTemplate>,
    )

    expect(screen.getByRole('img', { name: 'Banner de teste' })).toHaveAttribute('src', 'mobile.png')
    expect(container.querySelectorAll('source')).toHaveLength(2)
    expect(screen.getByText('Conteúdo do formulário')).toBeInTheDocument()
  })
})
