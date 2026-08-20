import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App'

function Greeting({ name }: { name: string }) {
  return <h1>Hello {name}</h1>
}

describe('test harness', () => {
  it('renders a component and asserts on accessible output', () => {
    render(<Greeting name="Online-Shop" />)

    expect(screen.getByRole('heading', { name: 'Hello Online-Shop' })).toBeInTheDocument()
  })
})

describe('shopping journey', () => {
  it('adds a product, updates the cart view, and places an order', async () => {
    const user = userEvent.setup()
    render(<App />)

    const coffeeMug = screen.getByRole('heading', { name: 'Coffee Mug' }).closest('article')
    expect(coffeeMug).not.toBeNull()
    const addToCartButton = within(coffeeMug as HTMLElement).getByRole('button', { name: 'Add to Cart' })
    await user.click(addToCartButton)
    await user.click(addToCartButton)
    await user.click(screen.getByRole('button', { name: /Cart 2/ }))

    expect(screen.getByLabelText('Coffee Mug quantity')).toHaveValue(2)
    expect(screen.getByText('Total').parentElement).toHaveTextContent('$24.00')

    await user.click(screen.getByRole('button', { name: /Proceed to Checkout/ }))
    await user.type(screen.getByLabelText('Full name'), 'Alex Morgan')
    await user.type(screen.getByLabelText('Email address'), 'alex@example.com')
    await user.click(screen.getByRole('button', { name: 'Place Order' }))

    expect(screen.getByRole('dialog')).toHaveTextContent('Order placed successfully.')
    expect(screen.getByRole('button', { name: /Cart 0/ })).toBeInTheDocument()
  })

  it('shows a field-level error for an invalid email', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getAllByRole('button', { name: 'Add to Cart' })[0])
    await user.click(screen.getByRole('button', { name: /Cart 1/ }))
    await user.click(screen.getByRole('button', { name: /Proceed to Checkout/ }))
    await user.type(screen.getByLabelText('Full name'), 'Alex Morgan')
    await user.type(screen.getByLabelText('Email address'), 'not-an-email')
    await user.click(screen.getByRole('button', { name: 'Place Order' }))

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
  })
})
