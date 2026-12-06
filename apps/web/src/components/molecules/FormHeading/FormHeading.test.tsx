import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FormHeading } from './FormHeading'

describe('FormHeading', () => {
  it('renders the title as the main heading with its subtitle', () => {
    render(<FormHeading title="Login" subtitle="Boas-vindas! Faça seu login." />)

    expect(screen.getByRole('heading', { level: 1, name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Boas-vindas! Faça seu login.')).toBeInTheDocument()
  })
})
