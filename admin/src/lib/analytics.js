import { ordersAt } from './orders.js'

export const RANGES = [
  { days: 7, label: 'Last 7 days', bucket: 1 },
  { days: 30, label: 'Last 30 days', bucket: 1 },
  { days: 84, label: 'Last 12 weeks', bucket: 7 },
]

// Midnight, `offset` days from the day of `date` (calendar days, so clock changes don't matter)
const dayStart = (date, offset = 0) => {
  const d = new Date(date)
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + offset).getTime()
}

const between = (orders, from, to) => orders.filter((order) => order.date >= from && order.date < to)
const total = (orders) => orders.reduce((sum, order) => sum + order.amount, 0)
const itemCount = (orders) => orders.reduce((sum, order) => sum + order.items.reduce((n, item) => n + item.quantity, 0), 0)

// Change in percent against the period before; null when there is nothing to compare with
export const change = (now, before) => (before > 0 ? Math.round(((now - before) / before) * 100) : null)

const group = (orders, key, label) => {
  const groups = new Map()
  for (const item of orders.flatMap((order) => order.items)) {
    const id = item[key]
    const row = groups.get(id) || { id, name: item[label], image: item.image?.[0], units: 0, value: 0 }
    row.units += item.quantity
    row.value += item.price * item.quantity
    groups.set(id, row)
  }
  return [...groups.values()].sort((a, b) => b.value - a.value)
}

export const analyse = (orders, { days, bucket }, now = Date.now()) => {
  const all = ordersAt(orders)
  const sales = between(all, dayStart(now, 1 - days), dayStart(now, 1))
  const before = between(all, dayStart(now, 1 - days * 2), dayStart(now, 1 - days))

  const series = Array.from({ length: days / bucket }, (_, i) => {
    const from = dayStart(now, 1 - days + i * bucket)
    const to = dayStart(now, 1 - days + (i + 1) * bucket)
    const inside = between(sales, from, to)
    return { from, to, orders: inside.length, value: total(inside) }
  })

  const average = (list) => (list.length ? total(list) / list.length : 0)
  const figure = (measure) => ({ value: measure(sales), change: change(measure(sales), measure(before)) })

  return {
    sales,
    series,
    figures: {
      sales: figure(total),
      orders: figure((list) => list.length),
      average: figure(average),
      items: figure(itemCount),
    },
    departments: group(sales, 'category', 'category'),
    products: group(sales, '_id', 'name').slice(0, 5),
  }
}

// Round axis steps: 0, 200, 400...
export const ticks = (max, count = 4) => {
  if (max <= 0) return [0, 50, 100]
  const raw = max / count
  const power = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].find((n) => n * power >= raw) * power
  return Array.from({ length: Math.ceil(max / step) + 1 }, (_, i) => i * step)
}
