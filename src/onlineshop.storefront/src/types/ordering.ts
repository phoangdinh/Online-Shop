export interface OrderLineRequest {
  productId: string
  quantity: number
}

export interface PlaceOrderRequest {
  customer: {
    fullName: string
    email: string
    phone: string
  }
  shippingAddress: {
    line1: string
    line2?: string
    city: string
    postalCode: string
    country: string
  }
  items: OrderLineRequest[]
}

export interface OrderLine {
  productId: string
  productName: string
  unitPrice: number
  quantity: number
  lineTotal: number
}

export type OrderStatus = 'PendingPayment' | 'Paid' | 'Shipped' | 'Cancelled'

export interface OrderConfirmation {
  orderNumber: string
  placedAt: string
  lines: OrderLine[]
  total: number
  status: OrderStatus
}
