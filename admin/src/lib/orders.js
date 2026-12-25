export const STATUSES = ['Order Placed', 'Packing', 'Shipped', 'Out for delivery', 'Delivered']

// A card order that was never paid is not a sale
export const isSale = (order) => order.paymentMethod === 'COD' || order.payment

// The one filter behind every order list and count, so all screens agree.
// Abandoned card payments are kept apart: they must not be packed.
export const UNPAID = 'Not paid'
export const ordersAt = (orders, filter) =>
  filter === UNPAID
    ? orders.filter((order) => !isSale(order))
    : orders.filter((order) => isSale(order) && (!filter || order.status === filter))

export const findOrders = (orders, query) => {
  const text = query.trim().toLowerCase().replace(/^#/, '')
  if (!text) return orders
  return orders.filter(({ _id, address }) =>
    _id.endsWith(text) || `${address.firstName} ${address.lastName}`.toLowerCase().includes(text) || String(address.phone || '').includes(text))
}

export const summarise = (orders) => {
  const sales = ordersAt(orders)
  return {
    value: sales.reduce((sum, order) => sum + order.amount, 0),
    sales: sales.length,
    toDeliver: sales.filter((order) => order.status !== 'Delivered').length,
    byStatus: STATUSES.map((status) => [status, ordersAt(orders, status).length]),
  }
}

export const paymentLabel = (order) =>
  order.paymentMethod === 'COD' ? 'Cash on delivery' : order.payment ? 'Paid by card' : 'Card, not paid'
