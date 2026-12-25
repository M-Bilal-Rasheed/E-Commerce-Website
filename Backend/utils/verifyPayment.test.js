import { test } from 'node:test'
import assert from 'node:assert/strict'
import { paymentOutcome } from './verifyPayment.js'

const order = { userId: 'u1', paymentMethod: 'Stripe', payment: false }

test('an order is paid only when Stripe says so', () => {
    assert.equal(paymentOutcome({ order, userId: 'u1', paymentStatus: 'paid' }), 'paid')
    assert.equal(paymentOutcome({ order, userId: 'u1', paymentStatus: 'unpaid' }), 'unpaid')
    assert.equal(paymentOutcome({ order, userId: 'u1', paymentStatus: undefined }), 'unpaid')
})

test("nobody can confirm or cancel someone else's order", () => {
    assert.equal(paymentOutcome({ order, userId: 'u2', paymentStatus: 'paid' }), 'not-found')
    assert.equal(paymentOutcome({ order, userId: undefined, paymentStatus: 'paid' }), 'not-found')
    assert.equal(paymentOutcome({ order: null, userId: 'u1', paymentStatus: 'paid' }), 'not-found')
})

test('a cash order is never touched, and a paid order is never cancelled', () => {
    assert.equal(paymentOutcome({ order: { ...order, paymentMethod: 'COD' }, userId: 'u1' }), 'not-found')
    assert.equal(paymentOutcome({ order: { ...order, payment: true }, userId: 'u1' }), 'paid')
})
