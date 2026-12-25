import { useCallback, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import Icon from '../components/Icon'
import LoadError from '../components/LoadError'
import StatusPill from '../components/StatusPill'
import { getOrders, post } from '../lib/api'
import { money } from '../lib/money'
import { findOrders, isSale, ordersAt, paymentLabel, STATUSES, UNPAID } from '../lib/orders'
import { useLoad } from '../lib/useLoad'

const COLUMNS = 'grid grid-cols-[1fr_auto_1.5rem] items-center gap-x-4 gap-y-1 px-5 lg:grid-cols-[6.5rem_1.6fr_1.2fr_1.2fr_6rem_1.5rem] lg:px-6'

const Order = ({ order, startOpen, saving, onStatus }) => {
  const [open, setOpen] = useState(startOpen)
  const { address } = order
  const items = order.items.reduce((sum, item) => sum + item.quantity, 0)
  return (
    <li className='border-b border-line last:border-0'>
      <button type='button' aria-expanded={open} onClick={() => setOpen(!open)} className={`${COLUMNS} w-full py-3.5 text-left transition-colors hover:bg-mist`}>
        <span className='text-muted max-lg:order-4'>#{order._id.slice(-6)}</span>
        <span className='min-w-0'><span className='block truncate font-semibold'>{address.firstName} {address.lastName}</span><span className='text-sm text-muted'>{new Date(order.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}, {items} {items === 1 ? 'item' : 'items'}</span></span>
        <span className='max-lg:order-5 max-lg:col-span-2 max-lg:justify-self-end'><StatusPill status={isSale(order) ? order.status : UNPAID} /></span>
        <span className='text-muted max-lg:hidden'>{paymentLabel(order)}</span>
        <span className='text-right font-semibold tabular-nums'>{money(order.amount)}</span>
        <Icon name='down' size={18} className={`text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className='pop-in grid gap-7 bg-mist px-5 py-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-6'>
          <ul className='flex flex-col gap-3'>
            {order.items.map((item) => (
              <li key={item._id + item.size} className='flex gap-3.5'>
                <img src={item.image[0]} alt='' className='h-16 w-[3.2rem] shrink-0 rounded-md bg-white object-cover' />
                <div><p className='font-medium leading-snug'>{item.name}</p><p className='text-muted'>Size {item.size}, quantity {item.quantity}</p></div>
              </li>
            ))}
          </ul>
          <address className='not-italic'>
            <p className='mb-1 font-semibold'>Deliver to</p>
            <p>{address.street}</p>
            <p>{[address.city, address.state, address.zipcode].filter(Boolean).join(', ')}</p>
            <p>{address.country}</p>
            {address.phone && <a className='underline underline-offset-4' href={`tel:${address.phone}`}>{address.phone}</a>}
          </address>
          <div>
            <label className='field'>
              <span>Status</span>
              <select className='input' value={order.status} disabled={saving} onChange={(e) => onStatus(order._id, e.target.value)}>
                {STATUSES.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
            <p className='mt-3 text-muted lg:hidden'>{paymentLabel(order)}</p>
          </div>
        </div>
      )}
    </li>
  )
}

const Orders = ({ token }) => {
  const load = useCallback(() => getOrders(token), [token])
  const { data: orders, setData, error, reload } = useLoad(load)
  const [params, setParams] = useSearchParams()
  const [saving, setSaving] = useState('')
  const chosen = params.get('status') || ''
  const query = params.get('q') || ''

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value); else next.delete(key)
    setParams(next, { replace: true })
  }

  const statusHandler = async (orderId, status) => {
    setSaving(orderId)
    try {
      await post('/api/order/status', { orderId, status }, token)
      setData((list) => list.map((order) => (order._id === orderId ? { ...order, status } : order)))
      toast.success(`Order moved to ${status}`)
    } catch (err) {
      toast.error(err.message)
    }
    setSaving('')
  }

  const found = orders ? findOrders(orders, query) : []
  const shown = ordersAt(found, chosen)

  return (
    <>
      <h1 className='mb-6'>Orders</h1>
      {error && !orders ? <LoadError what='orders' message={error} retry={reload} /> : !orders ? <div className='skeleton h-96' /> : <>
        <div className='mb-5 flex flex-wrap gap-2'>
          <label className='relative mr-2 w-full sm:w-72'>
            <span className='sr-only'>Search orders</span>
            <Icon name='search' size={18} className='absolute left-3 top-3.5 text-muted' />
            <input type='search' className='input pl-10' placeholder='Name, phone or order number' value={query} onChange={(e) => set('q', e.target.value)} />
          </label>
          <div role='group' aria-label='Filter by status' className='flex flex-wrap gap-2'>
            {['', ...STATUSES, UNPAID].map((status) => (
              <button key={status} type='button' className='chip' aria-pressed={chosen === status} onClick={() => set('status', status)}>
                {status || 'All'} <span className='tabular-nums opacity-70'>{ordersAt(found, status).length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className='panel overflow-hidden'>
          <div className={`${COLUMNS} border-b border-line py-3 text-sm text-muted max-lg:hidden`} aria-hidden='true'>
            <span>Order</span><span>Customer</span><span>Status</span><span>Payment</span><span className='text-right'>Total</span><span />
          </div>
          {shown.length === 0 ? <p className='px-6 py-14 text-center'>{query || chosen ? 'No orders match.' : 'No orders yet.'}</p> : (
            <ul>{shown.map((order) => <Order key={order._id} order={order} startOpen={shown.length === 1} saving={saving === order._id} onStatus={statusHandler} />)}</ul>
          )}
        </div>
      </>}
    </>
  )
}

export default Orders
