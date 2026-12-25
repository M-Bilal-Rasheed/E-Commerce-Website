import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useShop } from '../context/shop'
import { browse, CATEGORIES, TYPES, TYPE_LABELS } from '../lib/catalog'
import ProductGrid from '../components/ProductGrid'

const Collection = () => {
  const { products, status } = useShop()
  // filters live in the address, so a filtered page can be shared and the back button works
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const sort = params.get('sort') || 'newest'

  const found = useMemo(() => browse(products, {
    categories: params.getAll('category'),
    types: params.getAll('type'),
    query: params.get('q') || '',
    sort: params.get('sort') || 'newest',
  }), [products, params])

  const toggle = (key, value) => {
    const next = new URLSearchParams(params)
    const chosen = params.getAll(key)
    next.delete(key)
    const after = chosen.includes(value) ? chosen.filter((item) => item !== value) : [...chosen, value]
    after.forEach((item) => next.append(key, item))
    setParams(next, { replace: true })
  }
  const set = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value); else next.delete(key)
    setParams(next, { replace: true })
  }

  const categories = params.getAll('category')
  const filtered = categories.length > 0 || params.has('type') || query
  const title = query ? `Results for “${query}”` : categories.length === 1 ? `${categories[0] === 'Kids' ? 'Kids’' : `${categories[0]}’s`} clothing` : 'All clothing'

  const chips = (key, options, labels = {}) => options.map((option) => (
    <button key={option} type='button' className='chip' aria-pressed={params.getAll(key).includes(option)} onClick={() => toggle(key, option)}>{labels[option] || option}</button>
  ))

  return (
    <div className='wrap pb-24 pt-10 lg:pt-16'>
      <h1 className='h-page'>{title}</h1>

      <div className='mb-10 mt-8 flex flex-col gap-4 border-y border-line py-4 lg:flex-row lg:items-center lg:justify-between'>
        <div className='flex flex-wrap gap-2'>
          <div role='group' aria-label='Department' className='flex gap-2'>{chips('category', CATEGORIES)}</div>
          <span className='mx-2 hidden w-px self-stretch bg-line sm:block' aria-hidden='true' />
          <div role='group' aria-label='Type' className='flex gap-2'>{chips('type', TYPES, TYPE_LABELS)}</div>
        </div>
        <div className='flex items-center justify-between gap-6'>
          <p aria-live='polite' className='text-muted'>{status === 'ready' && `${found.length} ${found.length === 1 ? 'piece' : 'pieces'}`}</p>
          <label className='flex items-center gap-2'>
            <span className='text-muted'>Sort</span>
            <select value={sort} onChange={(e) => set('sort', e.target.value === 'newest' ? '' : e.target.value)} className='min-h-11 bg-white pr-1 font-semibold'>
              <option value='newest'>Newest first</option>
              <option value='low-high'>Price, low to high</option>
              <option value='high-low'>Price, high to low</option>
            </select>
          </label>
        </div>
      </div>

      {status === 'ready' && found.length === 0 ? (
        <div className='py-20 text-center'>
          <p className='mb-6 text-lg'>{filtered ? 'No products match your search or filters.' : 'New clothing is on its way. Check back soon.'}</p>
          {filtered && <button type='button' className='btn btn-dark' onClick={() => setParams({}, { replace: true })}>Clear all filters</button>}
        </div>
      ) : <ProductGrid products={found} skeletons={12} />}
    </div>
  )
}

export default Collection
