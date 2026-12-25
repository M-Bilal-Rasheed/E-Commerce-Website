import { UNPAID } from '../lib/orders'

const COLORS = {
  'Order Placed': ['#fdf0d5', '#b87503'],
  Packing: ['#e6effb', '#2f6fc4'],
  Shipped: ['#e6effb', '#2f6fc4'],
  'Out for delivery': ['#e6effb', '#2f6fc4'],
  Delivered: ['#e2f3e8', '#1f8a4c'],
  [UNPAID]: ['#ffe3e0', '#a3173a'],
}

const StatusPill = ({ status }) => {
  const [ground, dot] = COLORS[status] || ['#f4f2f2', '#665f61']
  return (
    <span className='inline-flex items-center gap-2 whitespace-nowrap rounded-full px-2.5 py-1 text-sm font-medium' style={{ background: ground }}>
      <span className='h-2 w-2 rounded-full' style={{ background: dot }} />{status}
    </span>
  )
}

export default StatusPill
