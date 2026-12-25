// Stripe calls this itself when a payment goes through, so an order is marked
// paid even if the shopper closes the tab before coming back to the shop.
//
// The route needs the raw request body (see server.js): the signature is made
// from the exact bytes Stripe sent.

const PAID_EVENTS = ['checkout.session.completed', 'checkout.session.async_payment_succeeded']

export const createStripeWebhook = ({ stripe, secret, markPaid }) => async (req, res) => {
    let event
    try {
        event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], secret())
    } catch (error) {
        console.log('Stripe webhook refused:', error.message)
        return res.status(400).send('Invalid signature')
    }

    try {
        const session = event.data.object
        if (PAID_EVENTS.includes(event.type) && session.payment_status === 'paid') {
            await markPaid(session.id)
        }
        res.json({ received: true })
    } catch (error) {
        // anything but a 2xx makes Stripe send the message again later
        console.log(error)
        res.status(500).send('Could not update the order')
    }
}
