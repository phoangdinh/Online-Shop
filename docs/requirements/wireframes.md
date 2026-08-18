# Workshop MVP Low-Fidelity Wireframes

## Scope Note

These desktop ASCII wireframes represent the approved three-feature workshop MVP. A separate Product Detail screen is intentionally not included: customers view product information in the Product List, and product-detail pages are out of scope.

## 1. Product List

**Main UI elements:** Product rows, name, price, availability, Add to Cart action, and Cart navigation.

**User actions:** View product information, add a product, and open the cart.

**Data displayed:** Product name, price, and availability. All seeded MVP products are available.

**Navigation:** This is the entry screen. Add to Cart updates the cart; Cart opens Shopping Cart.

```text
+------------------------------------------------------------------------------+
| Shopping Web App                                      [ Cart (2) ]           |
+------------------------------------------------------------------------------+
| Products                                                                     |
|------------------------------------------------------------------------------|
| Coffee Mug                 12.00          Available          [ Add to Cart ] |
| Notebook                   8.00           Available          [ Add to Cart ] |
| Desk Lamp                  25.00          Available          [ Add to Cart ] |
|                                                                              |
| [i] Product name, price, and availability are viewed in this list.          |
+------------------------------------------------------------------------------+
```

## 2. Product Detail

No Product Detail screen is created. It is explicitly out of scope for the approved MVP; product information is viewed directly on the Product List. There is no Product Detail navigation, action, or additional data beyond the list display.

## 3. Shopping Cart

**Main UI elements:** Cart item rows, quantity input, Remove action, line totals, and Checkout action.

**User actions:** Change quantity, remove an item, return to products, and start checkout.

**Data displayed:** Product name, price, quantity, and line total.

**Navigation:** Reached from Product List; returns to Product List or proceeds to Checkout.

```text
+------------------------------------------------------------------------------+
| Shopping Cart                                      [ Continue Shopping ]     |
+------------------------------------------------------------------------------+
| Product                    Price       Quantity              Line Total     |
|------------------------------------------------------------------------------|
| Coffee Mug                 12.00       [ 2 ]                 24.00 [Remove]|
| Notebook                   8.00        [ 1 ]                  8.00 [Remove]|
|                                                                              |
| Quantity: whole number from 1 through 100                                   |
|                                                                              |
|                                             [ Proceed to Checkout ]         |
+------------------------------------------------------------------------------+
```

## 4. Checkout

**Main UI elements:** Full name field, email field, field-level validation area, and Place Order action.

**User actions:** Enter full name and email, correct invalid fields, place the order, and return to cart.

**Data displayed:** Required checkout fields only.

**Navigation:** Reached from Shopping Cart; successful order shows Order Confirmation.

```text
+------------------------------------------------------------------------------+
| Checkout                                                   [ Back to Cart ]   |
+------------------------------------------------------------------------------+
| Full name                                                                    |
| [__________________________________________________________________________] |
|                                                                              |
| Email address                                                                |
| [__________________________________________________________________________] |
| [!] Enter a valid email address.                                             |
|                                                                              |
|                                      [ Place Order ]                         |
+------------------------------------------------------------------------------+
```

## 5. Order Confirmation

**Main UI elements:** Small success popup and Close action.

**User actions:** Acknowledge or close the popup.

**Data displayed:** Order-success message only.

**Navigation:** Reached only after successful checkout; the cart is cleared.

```text
+------------------------------------------------------------------------------+
| Shopping Web App                                      [ Cart (0) ]           |
+------------------------------------------------------------------------------+
|                                                                              |
|                  +--------------------------------------+                  |
|                  | Order placed successfully.            |                  |
|                  | Your cart has been cleared.           |                  |
|                  |                         [ Close ]    |                  |
|                  +--------------------------------------+                  |
|                                                                              |
+------------------------------------------------------------------------------+
```

## Traceability

| Requirement | Wireframe Coverage |
|---|---|
| US-5.1 - Browse products | Product List |
| US-5.2 - Manage shopping cart | Product List and Shopping Cart |
| US-5.3 - Checkout and place an order | Checkout and Order Confirmation |