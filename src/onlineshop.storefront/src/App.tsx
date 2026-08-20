import { useState } from 'react'
import './App.css'

interface Product {
  id: string
  name: string
  price: number
  accent: string
}

interface CartLine extends Product {
  quantity: number
}

const products: Product[] = [
  { id: 'coffee-mug', name: 'Coffee Mug', price: 12, accent: 'CM' },
  { id: 'notebook', name: 'Notebook', price: 8, accent: 'NB' },
  { id: 'desk-lamp', name: 'Desk Lamp', price: 25, accent: 'DL' },
]

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function readCart(): CartLine[] {
  try {
    const stored = window.localStorage.getItem('online-shop-cart')
    if (!stored) return []
    const saved = JSON.parse(stored) as Array<{ id: string; quantity: number }>
    return saved.flatMap(({ id, quantity }) => {
      const product = products.find((item) => item.id === id)
      return product && Number.isInteger(quantity) && quantity >= 1 && quantity <= 100
        ? [{ ...product, quantity }]
        : []
    })
  } catch {
    return []
  }
}

function App() {
  const [view, setView] = useState<'products' | 'cart' | 'checkout'>('products')
  const [cart, setCart] = useState<CartLine[]>(readCart)
  const [confirmationOpen, setConfirmationOpen] = useState(false)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({})

  const cartCount = cart.reduce((total, line) => total + line.quantity, 0)
  const cartTotal = cart.reduce((total, line) => total + line.price * line.quantity, 0)

  function saveCart(nextCart: CartLine[]) {
    setCart(nextCart)
    try {
      window.localStorage.setItem(
        'online-shop-cart',
        JSON.stringify(nextCart.map(({ id, quantity }) => ({ id, quantity }))),
      )
    } catch {
    }
  }

  function addToCart(product: Product) {
    const existing = cart.find((line) => line.id === product.id)
    if (existing) {
      saveCart(
        cart.map((line) =>
          line.id === product.id
            ? { ...line, quantity: Math.min(line.quantity + 1, 100) }
            : line,
        ),
      )
      return
    }
    saveCart([...cart, { ...product, quantity: 1 }])
  }

  function updateQuantity(id: string, value: string) {
    const quantity = Number(value)
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) return
    saveCart(cart.map((line) => (line.id === id ? { ...line, quantity } : line)))
  }

  function removeFromCart(id: string) {
    saveCart(cart.filter((line) => line.id !== id))
  }

  function placeOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors: typeof errors = {}
    if (!fullName.trim()) nextErrors.fullName = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      saveCart([])
      setConfirmationOpen(true)
      setView('products')
    }
  }

  return (
    <div className="shop-shell">
      <header className="site-header">
        <button className="brand" type="button" onClick={() => setView('products')}>
          <span className="brand-mark">S</span>
          <span>Studio Supply</span>
        </button>
        <button className="cart-button" type="button" onClick={() => setView('cart')}>
          Cart <span className="cart-count">{cartCount}</span>
        </button>
      </header>

      <main>
        {view === 'products' && (
          <section className="content-section" aria-labelledby="products-heading">
            <div className="section-intro">
              <p className="eyebrow">Curated for your desk</p>
              <h1 id="products-heading">Small things, better days.</h1>
              <p className="intro-copy">Useful objects with a little more character.</p>
            </div>
            <div className="product-list">
              {products.map((product) => (
                <article className="product-row" key={product.id}>
                  <div className="product-swatch" aria-hidden="true">{product.accent}</div>
                  <div className="product-info">
                    <h2>{product.name}</h2>
                    <p>Available</p>
                  </div>
                  <strong>{currency.format(product.price)}</strong>
                  <button className="button button-primary" type="button" onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {view === 'cart' && (
          <section className="content-section" aria-labelledby="cart-heading">
            <div className="section-heading">
              <div><p className="eyebrow">Your selection</p><h1 id="cart-heading">Shopping Cart</h1></div>
              <button className="button button-quiet" type="button" onClick={() => setView('products')}>Continue Shopping</button>
            </div>
            {cart.length === 0 ? <p className="empty-state">Your cart is waiting for something useful.</p> : <>
              <div className="cart-list">
                {cart.map((line) => (
                  <article className="cart-row" key={line.id}>
                    <div><h2>{line.name}</h2><p>{currency.format(line.price)} each</p></div>
                    <label>Quantity<input aria-label={`${line.name} quantity`} type="number" min="1" max="100" value={line.quantity} onChange={(event) => updateQuantity(line.id, event.target.value)} /></label>
                    <strong>{currency.format(line.price * line.quantity)}</strong>
                    <button className="remove-button" type="button" onClick={() => removeFromCart(line.id)}>Remove</button>
                  </article>
                ))}
              </div>
              <div className="cart-summary"><span>Total</span><strong>{currency.format(cartTotal)}</strong></div>
              <button className="button button-primary checkout-button" type="button" onClick={() => setView('checkout')}>Proceed to Checkout <span aria-hidden="true">→</span></button>
            </>}
          </section>
        )}

        {view === 'checkout' && (
          <section className="content-section checkout-section" aria-labelledby="checkout-heading">
            <div className="section-heading"><div><p className="eyebrow">Almost there</p><h1 id="checkout-heading">Checkout</h1></div><button className="button button-quiet" type="button" onClick={() => setView('cart')}>Back to Cart</button></div>
            <form className="checkout-form" onSubmit={placeOrder} noValidate>
              <label htmlFor="full-name">Full name<input id="full-name" value={fullName} onChange={(event) => setFullName(event.target.value)} aria-invalid={Boolean(errors.fullName)} />{errors.fullName && <span className="field-error">{errors.fullName}</span>}</label>
              <label htmlFor="email">Email address<input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(errors.email)} />{errors.email && <span className="field-error">{errors.email}</span>}</label>
              <button className="button button-primary" type="submit">Place Order</button>
            </form>
          </section>
        )}
      </main>

      {confirmationOpen && <div className="modal-backdrop" role="presentation"><section className="confirmation-modal" role="dialog" aria-modal="true" aria-labelledby="confirmation-heading"><span className="success-mark" aria-hidden="true">✓</span><p className="eyebrow">Thank you</p><h2 id="confirmation-heading">Order placed successfully.</h2><p>Your cart has been cleared.</p><button className="button button-primary" type="button" onClick={() => setConfirmationOpen(false)}>Close</button></section></div>}
    </div>
  )
}

export default App
