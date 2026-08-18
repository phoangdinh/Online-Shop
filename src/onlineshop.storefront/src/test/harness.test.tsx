import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

function Greeting({ name }: { name: string }) {
  return <h1>Hello {name}</h1>
}

describe('test harness', () => {
  it('renders a component and asserts on accessible output', () => {
    render(<Greeting name="Online-Shop" />)

    expect(screen.getByRole('heading', { name: 'Hello Online-Shop' })).toBeInTheDocument()
  })
})
