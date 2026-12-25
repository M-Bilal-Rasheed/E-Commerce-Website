// Pure catalogue helpers, shared by the pages and covered by catalog.test.js

export const CATEGORIES = ['Women', 'Men', 'Kids']
export const TYPES = ['Topwear', 'Bottomwear', 'Winterwear']
export const TYPE_LABELS = { Topwear: 'Tops', Bottomwear: 'Bottoms', Winterwear: 'Winterwear' }

export const newestFirst = (products) => [...products].sort((a, b) => b.date - a.date)

export const matchesSearch = (product, query) => {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  // whole-word starts, so "men" does not also return every "women" product
  const text = ` ${product.name} ${product.category} ${product.subCategory}`.toLowerCase().replace(/[^a-z0-9]+/g, ' ')
  return words.every((word) => text.includes(` ${word}`))
}

export const browse = (products, { categories = [], types = [], query = '', sort = 'newest' } = {}) => {
  const found = products.filter((product) =>
    (categories.length === 0 || categories.includes(product.category)) &&
    (types.length === 0 || types.includes(product.subCategory)) &&
    matchesSearch(product, query))
  if (sort === 'low-high') return found.sort((a, b) => a.price - b.price)
  if (sort === 'high-low') return found.sort((a, b) => b.price - a.price)
  return newestFirst(found)
}

export const relatedTo = (product, products, limit = 4) =>
  products
    .filter((item) => item._id !== product._id && item.category === product.category)
    .sort((a, b) => (b.subCategory === product.subCategory) - (a.subCategory === product.subCategory))
    .slice(0, limit)
