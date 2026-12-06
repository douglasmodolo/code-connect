import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { routes } from './routes'

describe('routes', () => {
  it.each(['/', '/login'])('shows the login screen at %s', async (path) => {
    render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />)

    expect(await screen.findByRole('heading', { name: 'Login' })).toBeInTheDocument()
  })
})
