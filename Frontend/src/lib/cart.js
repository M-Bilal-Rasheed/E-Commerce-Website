// The cart is stored as { productId: { size: quantity } }

export const changeQuantity = (cart, id, size, quantity) => ({
  ...cart,
  [id]: { ...cart[id], [size]: quantity },
})

export const cartEntries = (cart) =>
  Object.entries(cart || {}).flatMap(([id, sizes]) =>
    Object.entries(sizes || {})
      .filter(([, quantity]) => quantity > 0)
      .map(([size, quantity]) => ({ id, size, quantity })))

// Lines that can really be bought. A product deleted from the shop drops out, so
// the count, the total, the cart page and the order always show the same items.
export const cartLines = (cart, products) => {
  const byId = new Map(products.map((product) => [product._id, product]))
  return cartEntries(cart)
    .filter(({ id }) => byId.has(id))
    .map(({ id, size, quantity }) => ({ product: byId.get(id), size, quantity }))
}

export const cartCount = (lines) => lines.reduce((sum, line) => sum + line.quantity, 0)
export const cartSubtotal = (lines) => lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0)

export const mergeCarts = (saved, guest) =>
  cartEntries(guest).reduce(
    (cart, { id, size, quantity }) => changeQuantity(cart, id, size, (cart[id]?.[size] || 0) + quantity),
    saved || {})
