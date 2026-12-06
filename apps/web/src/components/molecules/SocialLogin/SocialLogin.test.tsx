import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SocialLogin } from './SocialLogin'

describe('SocialLogin', () => {
  it('reports the chosen provider', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<SocialLogin onSelect={onSelect} />)

    await user.click(screen.getByRole('button', { name: 'Github' }))
    await user.click(screen.getByRole('button', { name: 'Gmail' }))

    expect(onSelect.mock.calls).toEqual([['github'], ['google']])
  })
})
