import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { FormField } from './FormField'

describe('FormField', () => {
  it('connects the label to the input', async () => {
    const user = userEvent.setup()
    render(<FormField label="Email ou usuário" />)

    const input = screen.getByLabelText('Email ou usuário')
    await user.type(input, 'ana')

    expect(input).toHaveValue('ana')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('shows the error and describes the input with it', () => {
    render(<FormField label="Senha" type="password" error="Informe sua senha." />)

    const input = screen.getByLabelText('Senha')
    expect(screen.getByRole('alert')).toHaveTextContent('Informe sua senha.')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Informe sua senha.')
  })
})
