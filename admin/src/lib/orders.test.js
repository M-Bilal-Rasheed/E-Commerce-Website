import { test } from 'node:test'
import assert from 'node:assert/strict'
import { findOrders, ordersAt, paymentLabel, summarise, UNPAID } from './orders.js'

const orders = [
  { amount: 110, paymentMethod: 'COD', payment: false, status: 'Order Placed' },
  { amount: 210, paymentMethod: 'Stripe', payment: true, status: 'Delivered' },
  { amount: 999, paymentMethod: 'Stripe', payment: false, status: 'Order Placed' },
]

test('unpaid card orders are not counted as sales anywhere', () => {
  const summary = summarise(orders)
  assert.equal(summary.value, 320)
  assert.equal(summary.sales, 2)
  assert.equal(summary.toDeliver, 1)
  assert.equal(summary.byStatus.reduce((sum, [, count]) => sum + count, 0), summary.sales)
})

test('the overview and the orders page count the same orders', () => {
  const summary = summarise(orders)
  assert.equal(ordersAt(orders, '').length, summary.sales)
  for (const [status, count] of summary.byStatus) assert.equal(ordersAt(orders, status).length, count)
  assert.deepEqual(ordersAt(orders, UNPAID).map((order) => order.amount), [999])
})

test('orders are found by name, phone or number', () => {
  const list = [{ _id: 'abc123', address: { firstName: 'Ayesha', lastName: 'Khan', phone: '0300' } }, { _id: 'def456', address: {} }]
  for (const query of ['ayesha kh', '0300', '#abc123']) assert.deepEqual(findOrders(list, query), [list[0]])
  assert.equal(findOrders(list, ' ').length, 2)
})

test('payment labels', () => {
  assert.deepEqual(orders.map(paymentLabel), ['Cash on delivery', 'Paid by card', 'Card, not paid'])
})
