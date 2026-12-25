import { test } from 'node:test'
import assert from 'node:assert/strict'
import { analyse, change, RANGES, ticks } from './analytics.js'

const now = new Date(2026, 10, 20, 15).getTime()
const day = (n) => new Date(2026, 10, 20 - n, 12).getTime()
const item = (_id, category, price, quantity) => ({ _id, name: _id, category, price, quantity })
const orders = [
  { date: day(0), amount: 210, paymentMethod: 'COD', status: 'Packing', items: [item('shirt', 'Men', 100, 2)] },
  { date: day(6), amount: 60, paymentMethod: 'Stripe', payment: true, status: 'Delivered', items: [item('top', 'Women', 50, 1)] },
  { date: day(3), amount: 999, paymentMethod: 'Stripe', payment: false, status: 'Order Placed', items: [item('top', 'Women', 989, 1)] },
  { date: day(7), amount: 90, paymentMethod: 'COD', status: 'Delivered', items: [item('top', 'Women', 80, 1)] },
]

test('the chart, the tiles and the lists add up to the same sales, without unpaid orders', () => {
  for (const range of RANGES) {
    const { figures, series, sales, departments } = analyse(orders, range, now)
    assert.equal(series.reduce((sum, point) => sum + point.value, 0), figures.sales.value)
    assert.equal(series.reduce((sum, point) => sum + point.orders, 0), figures.orders.value)
    assert.equal(sales.length, figures.orders.value)
    assert.equal(departments.reduce((sum, row) => sum + row.value, 0) + sales.length * 10, figures.sales.value)
  }
})

test('seven days means today and the six before, compared with the seven before that', () => {
  const { figures, products } = analyse(orders, RANGES[0], now)
  assert.equal(figures.sales.value, 270)
  assert.equal(figures.sales.change, 200)
  assert.equal(figures.items.value, 3)
  assert.deepEqual(products.map((row) => row.id), ['shirt', 'top'])
})

test('no earlier sales means no made-up percentage; an empty shop does not crash', () => {
  assert.equal(change(5, 0), null)
  assert.equal(analyse([], RANGES[1], now).figures.average.value, 0)
})

test('axis steps are round and cover the highest value', () => {
  assert.deepEqual(ticks(730), [0, 200, 400, 600, 800])
  assert.ok(ticks(1234).at(-1) >= 1234)
  assert.equal(ticks(0)[0], 0)
})
