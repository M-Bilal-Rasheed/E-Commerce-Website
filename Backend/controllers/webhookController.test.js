import { after, before, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import express from 'express'
import Stripe from 'stripe'
import { createStripeWebhook } from './webhookController.js'

const stripe = new Stripe('sk_test_placeholder')
const secret = 'whsec_test'
let paid, failing, server, url

before(async () => {
    const app = express()
    const markPaid = async (id) => { if (failing) throw new Error('database down'); paid.push(id) }
    app.post('/webhook', express.raw({ type: 'application/json' }), createStripeWebhook({ stripe, secret: () => secret, markPaid }))
    await new Promise((ready) => { server = app.listen(0, ready) })
    url = `http://localhost:${server.address().port}/webhook`
})
after(() => server.close())
beforeEach(() => { paid = []; failing = false })

const send = (type, session, signWith = secret) => {
    const payload = JSON.stringify({ id: 'evt_1', object: 'event', type, data: { object: session } })
    const signature = stripe.webhooks.generateTestHeaderString({ payload, secret: signWith })
    return fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', 'stripe-signature': signature }, body: payload })
}

test('a paid session from Stripe marks its order paid', async () => {
    assert.equal((await send('checkout.session.completed', { id: 'cs_1', payment_status: 'paid' })).status, 200)
    assert.deepEqual(paid, ['cs_1'])
})

test('a message with a wrong or missing signature is refused', async () => {
    assert.equal((await send('checkout.session.completed', { id: 'cs_1', payment_status: 'paid' }, 'whsec_wrong')).status, 400)
    assert.equal((await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })).status, 400)
    assert.deepEqual(paid, [])
})

test('unpaid sessions and other events change nothing', async () => {
    assert.equal((await send('checkout.session.completed', { id: 'cs_1', payment_status: 'unpaid' })).status, 200)
    assert.equal((await send('checkout.session.expired', { id: 'cs_1', payment_status: 'unpaid' })).status, 200)
    assert.deepEqual(paid, [])
})

test('a database problem answers 500, so Stripe tries again', async () => {
    failing = true
    assert.equal((await send('checkout.session.completed', { id: 'cs_1', payment_status: 'paid' })).status, 500)
})
