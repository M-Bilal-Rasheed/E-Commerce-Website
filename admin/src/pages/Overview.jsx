import { useCallback, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/Icon'
import LoadError from '../components/LoadError'
import SalesChart from '../components/SalesChart'
import StatusPill from '../components/StatusPill'
import { analyse, RANGES } from '../lib/analytics'
import { getOrders, getProducts } from '../lib/api'
import { money } from '../lib/money'
import { summarise } from '../lib/orders'
import { useLoad } from '../lib/useLoad'

const Change = ({ value }) => {
  if (value === null) return <p className='mt-1 text-sm text-muted'>No earlier sales to compare</p>
  return (
    <p className='mt-1 text-sm text-muted'>
      <span className={`font-semibold ${value > 0 ? 'text-[#1a7a42]' : value < 0 ? 'text-berry' : ''}`}>{value > 0 ? '↑ ' : value < 0 ? '↓ ' : ''}{Math.abs(value)}%</span> vs period before
    </p>
  )
}

const Card = ({ title, note, action, className = '', children }) => (
  <section className={`panel p-5 lg:p-6 ${className}`}>
    <div className='mb-4 flex items-baseline justify-between gap-4'>
      <h2 className='text-base font-semibold'>{title}{note && <span className='ml-2 text-sm font-normal text-muted'>{note}</span>}</h2>
      {action}
    </div>
    {children}
  </section>
)

const Overview = ({ token }) => {
  const navigate = useNavigate()
  const load = useCallback(() => Promise.all([getOrders(token), getProducts()]), [token])
  const { data, error, reload } = useLoad(load)
  const [range, setRange] = useState(RANGES[1])
  const report = useMemo(() => data && analyse(data[0], range), [data, range])

  if (error && !data) return <LoadError what='dashboard' message={error} retry={reload} />
  if (!data) return <><h1 className='mb-7'>Dashboard</h1><div className='skeleton h-28' /><div className='skeleton mt-6 h-28' /><div className='skeleton mt-6 h-96' /></>

  const [orders, products] = data
  const { byStatus } = summarise(orders)
  const { figures, series, sales, departments, products: best } = report
  const widest = departments[0]?.value || 1
  const nothing = <p className='py-8 text-center text-muted'>No sales in this period.</p>

  return (
    <>
      <div className='mb-6 flex flex-wrap items-center justify-between gap-4'>
        <div>
          <h1>Dashboard</h1>
          <p className='mt-1 text-muted'>{products.length} products in the shop</p>
        </div>
        <Link to='/add' className='btn btn-dark'><Icon name='plus' size={18} />Add product</Link>
      </div>

      <section className='panel overflow-hidden' aria-label='All orders by status'>
        <ul className='grid grid-cols-2 gap-px bg-line sm:grid-cols-5'>
          {byStatus.map(([status, count]) => (
            <li key={status} className='bg-white max-sm:last:col-span-2'>
              <Link to={`/orders?status=${encodeURIComponent(status)}`} className='flex h-full flex-col gap-2 px-5 py-4 transition-colors hover:bg-mist'>
                <span className='text-2xl font-semibold'>{count}</span>
                <span><StatusPill status={status} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div role='group' aria-label='Period' className='mb-4 mt-8 flex flex-wrap gap-2'>
        {RANGES.map((item) => <button key={item.days} type='button' className='chip' aria-pressed={range === item} onClick={() => setRange(item)}>{item.label}</button>)}
      </div>

      <dl className='grid grid-cols-2 gap-4 xl:grid-cols-4'>
        {[['Sales', money(figures.sales.value), figures.sales], ['Orders', figures.orders.value, figures.orders], ['Average order', money(Math.round(figures.average.value * 100) / 100), figures.average], ['Items sold', figures.items.value, figures.items]].map(([label, value, figure]) => (
          <div key={label} className='panel p-4 sm:p-5'>
            <dt className='text-muted'>{label}</dt>
            <dd><p className='mt-1 text-[1.7rem] font-semibold leading-tight tracking-tight'>{value}</p><Change value={figure.change} /></dd>
          </div>
        ))}
      </dl>

      <div className='mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'>
        <Card title='Sales' note={range.bucket === 7 ? 'per week' : 'per day'} className='min-w-0'><SalesChart series={series} /></Card>

        <Card title='Best-selling products'>
          {best.length === 0 ? nothing : (
            <ol className='flex flex-col gap-4'>
              {best.map((product) => (
                <li key={product.id} className='flex items-center gap-3.5'>
                  <img src={product.image} alt='' className='h-14 w-11 shrink-0 rounded-md bg-mist object-cover' />
                  <div className='min-w-0 flex-1'><p className='truncate font-medium'>{product.name}</p><p className='text-sm text-muted'>{product.units} sold</p></div>
                  <span className='font-semibold tabular-nums'>{money(product.value)}</span>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>

      <div className='mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'>
        <Card title='Latest orders' className='min-w-0' action={<Link to='/orders' className='text-sm font-semibold underline underline-offset-4'>All orders</Link>}>
          {sales.length === 0 ? nothing : (
            <table className='w-full text-left'>
              <thead className='text-sm text-muted'><tr className='border-b border-line'><th className='pb-2 font-medium'>Customer</th><th className='pb-2 font-medium max-sm:hidden'>Date</th><th className='pb-2 font-medium'>Status</th><th className='pb-2 text-right font-medium'>Total</th></tr></thead>
              <tbody>
                {sales.slice(0, 6).map((order) => (
                  <tr key={order._id} className='cursor-pointer border-b border-line transition-colors last:border-0 hover:bg-mist' onClick={() => navigate(`/orders?q=${order._id.slice(-6)}`)}>
                    <td className='py-3 pr-3'><Link to={`/orders?q=${order._id.slice(-6)}`} className='font-medium'>{order.address.firstName} {order.address.lastName}</Link></td>
                    <td className='pr-3 text-muted max-sm:hidden'>{new Date(order.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</td>
                    <td className='pr-3'><StatusPill status={order.status} /></td>
                    <td className='text-right font-semibold tabular-nums'>{money(order.amount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        <Card title='Sales by department' note='without delivery'>
          {departments.length === 0 ? nothing : (
            <ul className='flex flex-col gap-5'>
              {departments.map((row) => (
                <li key={row.id} title={`${row.units} items sold`}>
                  <div className='mb-1.5 flex justify-between'><span>{row.name}</span><span className='font-semibold tabular-nums'>{money(row.value)}</span></div>
                  <div className='h-3'><div className='bar h-full rounded-r bg-berry' style={{ width: `${(row.value / widest) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  )
}

export default Overview
