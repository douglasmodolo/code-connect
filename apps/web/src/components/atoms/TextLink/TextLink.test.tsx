import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { TextLink } from './TextLink'

describe('TextLink', () => {
  it('navigates to its destination when clicked', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<TextLink to="/register">Crie seu cadastro!</TextLink>} />
          <Route path="/register" element={<p>Página de cadastro</p>} />
        </Routes>
      </MemoryRouter>,
    )

    const link = screen.getByRole('link', { name: 'Crie seu cadastro!' })
    expect(link).toHaveAttribute('href', '/register')

    await user.click(link)
    expect(screen.getByText('Página de cadastro')).toBeInTheDocument()
  })
})
