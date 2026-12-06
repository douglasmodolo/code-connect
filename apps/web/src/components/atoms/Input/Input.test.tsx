import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Input } from './Input'

describe('Input', () => {
  it('accepts typed text', async () => {
    const user = userEvent.setup()
    render(<Input aria-label="Email ou usuário" placeholder="usuario123" />)

    const input = screen.getByRole('textbox', { name: 'Email ou usuário' })
    await user.type(input, 'ana')

    expect(input).toHaveValue('ana')
    expect(input).toHaveAttribute('placeholder', 'usuario123')
  })
})
