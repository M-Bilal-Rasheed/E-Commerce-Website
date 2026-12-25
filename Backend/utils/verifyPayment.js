// Decides what happens to an order when the shopper returns from Stripe.
// The "success" flag in the return URL can be typed by anyone, so an order is
// only marked paid when Stripe itself reports the session as paid, and only the
// owner of the order can confirm or cancel it.

export function paymentOutcome({ order, userId, paymentStatus }) {
    if (!order || !userId || String(order.userId) !== String(userId)) return 'not-found'
    if (order.payment) return 'paid'
    if (order.paymentMethod !== 'Stripe') return 'not-found'
    return paymentStatus === 'paid' ? 'paid' : 'unpaid'
}
