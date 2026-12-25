import { useEffect, useRef, useState } from 'react'
import { ticks } from '../lib/analytics'
import { money } from '../lib/money'

const HEIGHT = 280
const PAD = { top: 16, right: 12, bottom: 30, left: 54 }
const short = (time) => new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
const label = (point) => (point.to - point.from > 1.5 * 864e5 ? `${short(point.from)} to ${short(point.to - 1)}` : short(point.from))
const axisMoney = (value, top) => (value > 0 && top >= 10000 ? `$${value / 1000}K` : `$${value.toLocaleString('en-US')}`)

const SalesChart = ({ series }) => {
  const box = useRef(null)
  const [width, setWidth] = useState(0)
  const [active, setActive] = useState(null)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      // a passing width of 0 would remove the chart and replay its animation
      if (entry.contentRect.width > 0) setWidth(entry.contentRect.width)
    })
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  const steps = ticks(Math.max(...series.map((point) => point.value)))
  const top = steps.at(-1)
  const x = (i) => PAD.left + (i / (series.length - 1)) * (width - PAD.left - PAD.right)
  const y = (value) => HEIGHT - PAD.bottom - (value / top) * (HEIGHT - PAD.top - PAD.bottom)
  const line = series.map((point, i) => `${i ? 'L' : 'M'}${x(i)},${y(point.value)}`).join('')
  const every = Math.ceil(series.length / Math.max(2, Math.floor(width / 85)))
  const shown = active !== null && active < series.length ? active : null
  const point = shown !== null ? series[shown] : null

  const follow = (event) => {
    const at = event.clientX - box.current.getBoundingClientRect().left
    const i = Math.round(((at - PAD.left) / (width - PAD.left - PAD.right)) * (series.length - 1))
    setActive(Math.min(series.length - 1, Math.max(0, i)))
  }
  const keys = (event) => {
    const move = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!move) return
    event.preventDefault()
    setActive((i) => Math.min(series.length - 1, Math.max(0, (i ?? series.length) + move)))
  }

  return (
    <>
      <div
        ref={box} className='relative touch-pan-y' style={{ height: HEIGHT }} tabIndex={0} role='group'
        aria-label='Sales over time. Use the left and right arrow keys to read each point.'
        onPointerMove={follow} onPointerDown={follow} onPointerLeave={() => setActive(null)} onKeyDown={keys} onBlur={() => setActive(null)}
      >
        {width > 0 && (
          <svg width={width} height={HEIGHT} aria-hidden='true'>
            {steps.map((step) => (
              <g key={step}>
                <line x1={PAD.left} x2={width - PAD.right} y1={y(step)} y2={y(step)} stroke='var(--color-line)' />
                <text x={PAD.left - 10} y={y(step) + 4} textAnchor='end' className='fill-muted text-xs tabular-nums'>{axisMoney(step, top)}</text>
              </g>
            ))}
            {series.map((p, i) => (series.length - 1 - i) % every === 0 && (
              <text key={p.from} x={x(i)} y={HEIGHT - 8} textAnchor={i === series.length - 1 ? 'end' : i === 0 ? 'start' : 'middle'} className='fill-muted text-xs'>{short(p.from)}</text>
            ))}
            <g key={series.length}>
              <path d={`${line}L${x(series.length - 1)},${y(0)}L${x(0)},${y(0)}Z`} fill='var(--color-berry)' opacity='.1' className='chart-area' />
              <path d={line} fill='none' stroke='var(--color-berry)' strokeWidth='2' strokeLinejoin='round' strokeLinecap='round' pathLength='1' className='chart-line' />
            </g>
            {point && <>
              <line x1={x(shown)} x2={x(shown)} y1={PAD.top} y2={y(0)} stroke='var(--color-muted)' />
              <circle cx={x(shown)} cy={y(point.value)} r='5' fill='var(--color-berry)' stroke='#fff' strokeWidth='2' />
            </>}
          </svg>
        )}
        {point && (
          <div role='status' className='pointer-events-none absolute top-1 z-10 whitespace-nowrap rounded-lg border border-line bg-white px-3.5 py-2.5 shadow-lg' style={x(shown) > width / 2 ? { right: width - x(shown) + 12 } : { left: x(shown) + 12 }}>
            <p className='text-lg font-semibold leading-tight'>{money(point.value)}</p>
            <p className='text-sm text-muted'>{point.orders} {point.orders === 1 ? 'order' : 'orders'}, {label(point)}</p>
          </div>
        )}
      </div>
      <details className='mt-3 text-sm'>
        <summary className='inline-flex min-h-9 cursor-pointer items-center font-semibold text-muted hover:text-ink'>Show as a table</summary>
        <div className='mt-2 max-h-64 overflow-y-auto'>
          <table className='w-full text-left tabular-nums'>
            <thead className='sticky top-0 bg-white text-muted'><tr><th className='py-2 font-medium'>Date</th><th className='py-2 text-right font-medium'>Orders</th><th className='py-2 text-right font-medium'>Sales</th></tr></thead>
            <tbody>{series.map((p) => <tr key={p.from} className='border-t border-line'><td className='py-1.5'>{label(p)}</td><td className='text-right'>{p.orders}</td><td className='text-right'>{money(p.value)}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
    </>
  )
}

export default SalesChart
