import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useShop } from '../context/shop'
import { money } from '../lib/money'

const STEPS = ['Order Placed', 'Packing', 'Shipped', 'Out for delivery', 'Delivered']

const Progress = ({ status }) => {
  const at = Math.max(0, STEPS.indexOf(status))
  return (
    <div>
      <p className='font-semibold'>{STEPS[at]}</p>
      <div className='mt-3 flex gap-1' role='img' aria-label={`Step ${at + 1} of ${STEPS.length}: ${STEPS[at]}`}>
        {STEPS.map((step, i) => (
          <span key={step} className='h-1 flex-1 overflow-hidden bg-line'>
            <span className='block h-full origin-left bg-berry transition-transform duration-700 ease-out-soft' style={{ transform: `scaleX(${i <= at ? 1 : 0})` }} />
          </span>
        ))}
      </div>
    </div>
  )
}

const Orders = () => {
  const { backendUrl, token } = useShop()
  const [orders, setOrders] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const loadOrders = useCallback(async () => {
    if (!token) return
    try {
      const { data } = await axios.post(`${backendUrl}/api/order/userorders`, {}, { headers: { token } })
      if (!data.success) throw new Error(data.message)
      setOrders([...data.orders].sort((a, b) => b.date - a.date))
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }, [backendUrl, token])

  useEffect(() => { loadOrders() }, [loadOrders])

  const refresh = async () => { setBusy(true); await loadOrders(); setBusy(false) }

  const message = (text, action) => <div className='py-24 text-center'><p className='mb-6 text-lg'>{text}</p>{action}</div>

  return (
    <div className='wrap pb-24 pt-10 lg:pt-16'>
      <div className='flex flex-wrap items-baseline justify-between gap-4'>
        <h1 className='h-page'>Your orders</h1>
        {orders?.length > 0 && <button type='button' disabled={busy} className='min-h-11 font-semibold' onClick={refresh}><span className='link'>{busy ? 'Checking…' : 'Refresh status'}</span></button>}
      </div>

      {!token ? message('Sign in to see your orders.', <Link to='/login' state={{ from: '/orders' }} className='btn btn-dark'>Sign in</Link>)
        : error ? message(`Your orders could not be loaded. ${error}`, <button type='button' className='btn btn-dark' onClick={refresh}>Try again</button>)
        : !orders ? <div className='skeleton mt-10 h-48' />
        : orders.length === 0 ? message('You have not ordered anything yet.', <Link to='/collection' className='btn btn-dark'>Shop the collection</Link>)
        : (
          <ul className='mt-10 flex flex-col gap-8'>
            {orders.map((order) => (
              <li key={order._id} className='border border-line'>
                <div className='grid gap-6 bg-mist p-5 sm:p-7 md:grid-cols-[1fr_20rem]'>
                  <dl className='flex flex-wrap gap-x-10 gap-y-3'>
                    <div><dt className='text-muted'>Ordered</dt><dd className='font-semibold'>{new Date(order.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</dd></div>
                    <div><dt className='text-muted'>Total</dt><dd className='font-semibold'>{money(order.amount)}</dd></div>
                    <div><dt className='text-muted'>Payment</dt><dd className='font-semibold'>{order.paymentMethod === 'COD' ? 'Cash on delivery' : order.payment ? 'Paid by card' : 'Card, not paid'}</dd></div>
                  </dl>
                  <Progress status={order.status} />
                </div>
                <ul className='px-5 sm:px-7'>
                  {order.items.map((item) => (
                    <li key={item._id + item.size} className='flex gap-5 border-b border-line py-5 last:border-0'>
                      <img src={item.image[0]} alt='' className='aspect-[4/5] w-20 shrink-0 bg-mist object-cover' />
                      <div className='flex-1'><p className='font-medium'>{item.name}</p><p className='text-muted'>Size {item.size}, quantity {item.quantity}</p></div>
                      <span className='font-semibold'>{money(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        )}
    </div>
  )
}

export default Orders
