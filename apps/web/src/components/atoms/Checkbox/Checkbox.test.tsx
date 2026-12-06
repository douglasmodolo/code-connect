import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { Checkbox } from './Checkbox'

function ControlledCheckbox() {
  const [checked, setChecked] = useState(false)
  return (
    <Checkbox
      label="Lembrar-me"
      checked={checked}
      onChange={(event) => setChecked(event.target.checked)}
    />
  )
}

describe('Checkbox', () => {
  it('toggles when its label is clicked', async () => {
    const user = userEvent.setup()
    render(<ControlledCheckbox />)

    const checkbox = screen.getByRole('checkbox', { name: 'Lembrar-me' })
    expect(checkbox).not.toBeChecked()

    await user.click(screen.getByText('Lembrar-me'))
    expect(checkbox).toBeChecked()

    await user.click(checkbox)
    expect(checkbox).not.toBeChecked()
  })
})
