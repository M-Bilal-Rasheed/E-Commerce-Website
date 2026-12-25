import { test } from 'node:test'
import assert from 'node:assert/strict'
import { browse, matchesSearch, newestFirst, relatedTo } from './catalog.js'
import { cartCount, cartLines, cartSubtotal, changeQuantity, mergeCarts } from './cart.js'

const product = (_id, name, category, subCategory, price, date) => ({ _id, name, category, subCategory, price, date })
const products = [
  product('a', 'Men Slim Fit Jeans', 'Men', 'Bottomwear', 200, 1),
  product('b', 'Women Cotton Top', 'Women', 'Topwear', 100, 3),
  product('c', 'Women Winter Jacket', 'Women', 'Winterwear', 300, 2),
]
const ids = (list) => list.map((item) => item._id)

test('new arrivals are the newest products, not the oldest', () => {
  assert.deepEqual(ids(newestFirst(products)), ['b', 'c', 'a'])
})

test('the chosen sort survives a filter change', () => {
  assert.deepEqual(ids(browse(products, { sort: 'high-low' })), ['c', 'a', 'b'])
  assert.deepEqual(ids(browse(products, { sort: 'high-low', categories: ['Women'] })), ['c', 'b'])
})

test('searching "men" does not return women\'s clothes', () => {
  assert.deepEqual(ids(browse(products, { query: 'men' })), ['a'])
  assert.equal(matchesSearch(products[2], 'jacket women'), true)
})

test('a product is never listed as related to itself', () => {
  assert.deepEqual(ids(relatedTo(products[1], products)), ['c'])
})

test('a deleted product leaves the count, total and lines together', () => {
  const lines = cartLines({ a: { M: 2 }, gone: { L: 5 }, b: { S: 0 } }, products)
  assert.equal(lines.length, 1)
  assert.equal(cartCount(lines), 2)
  assert.equal(cartSubtotal(lines), 400)
})

test('signing in keeps what a guest put in the cart', () => {
  assert.deepEqual(mergeCarts({ a: { M: 1 } }, { a: { M: 2, L: 1 }, b: { S: 1 } }), { a: { M: 3, L: 1 }, b: { S: 1 } })
  assert.deepEqual(mergeCarts(undefined, {}), {})
})

test('changing a quantity does not mutate the cart', () => {
  const cart = { a: { M: 1 } }
  assert.deepEqual(changeQuantity(cart, 'a', 'M', 4), { a: { M: 4 } })
  assert.equal(cart.a.M, 1)
})
