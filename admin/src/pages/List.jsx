import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import ConfirmDialog from '../components/ConfirmDialog'
import Icon from '../components/Icon'
import LoadError from '../components/LoadError'
import { getProducts, post } from '../lib/api'
import { money } from '../lib/money'
import { useLoad } from '../lib/useLoad'

const List = ({ token }) => {
  const { data: products, setData, error, reload } = useLoad(getProducts)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [doomed, setDoomed] = useState(null)
  const [busy, setBusy] = useState(false)

  const removeProduct = async () => {
    setBusy(true)
    try {
      await post('/api/product/remove', { id: doomed._id }, token)
      setData((list) => list.filter((product) => product._id !== doomed._id))
      toast.success(`${doomed.name} deleted`)
    } catch (err) {
      toast.error(err.message)
    }
    setDoomed(null)
    setBusy(false)
  }

  const shown = products?.filter((product) =>
    (!category || product.category === category) && product.name.toLowerCase().includes(query.trim().toLowerCase())) || []

  return (
    <>
      <div className='mb-6 flex flex-wrap items-center justify-between gap-4'>
        <h1>Products</h1>
        <Link to='/add' className='btn btn-dark'>Add a product</Link>
      </div>

      {error && !products ? <LoadError what='products' message={error} retry={reload} /> : !products ? <div className='skeleton h-96' /> : <>
        <div className='mb-5 flex flex-wrap items-center gap-3'>
          <label className='relative w-full sm:w-72'>
            <span className='sr-only'>Search products</span>
            <Icon name='search' size={18} className='absolute left-3 top-3.5 text-muted' />
            <input type='search' className='input pl-10' placeholder='Search by name' value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <div role='group' aria-label='Department' className='flex gap-2'>
            {['', 'Women', 'Men', 'Kids'].map((name) => <button key={name} type='button' className='chip' aria-pressed={category === name} onClick={() => setCategory(name)}>{name || 'All'}</button>)}
          </div>
          <p className='text-muted sm:ml-auto' aria-live='polite'>{shown.length} of {products.length}</p>
        </div>

        <div className='panel overflow-hidden'>
          <div className='hidden grid-cols-[4rem_3fr_1.3fr_1.3fr_.8fr_2.75rem] gap-4 border-b border-line px-6 py-3 text-muted md:grid'>
            <span className='col-span-2'>Product</span><span>Department</span><span>Sizes</span><span className='text-right'>Price</span><span />
          </div>
          {shown.length === 0 && <p className='px-6 py-14 text-center'>{products.length ? 'No products match.' : 'The shop is empty. Add your first product.'}</p>}
          <ul>
            {shown.map((product) => (
              <li key={product._id} className='grid grid-cols-[3.5rem_1fr_auto_2.75rem] items-center gap-4 border-b border-line px-4 py-3 transition-colors last:border-0 hover:bg-mist/70 md:grid-cols-[4rem_3fr_1.3fr_1.3fr_.8fr_2.75rem] md:px-6'>
                <img src={product.image[0]} alt='' loading='lazy' className='h-[4.4rem] w-14 rounded-md bg-mist object-cover' />
                <div className='min-w-0'>
                  <p className='font-medium leading-snug'>{product.name}</p>
                  {product.bestseller && <span className='mt-1 inline-block rounded-full bg-blush px-2.5 py-0.5 text-sm'>Best seller</span>}
                </div>
                <span className='max-md:hidden'>{product.category}, {product.subCategory.toLowerCase()}</span>
                <span className='max-md:hidden'>{product.sizes.join(', ')}</span>
                <span className='text-right font-semibold tabular-nums'>{money(product.price)}</span>
                <button type='button' className='icon-btn text-muted hover:bg-blush hover:text-berry' aria-label={`Delete ${product.name}`} onClick={() => setDoomed(product)}><Icon name='trash' size={20} /></button>
              </li>
            ))}
          </ul>
        </div>
      </>}

      {doomed && <ConfirmDialog title='Delete this product?' text={`${doomed.name} will leave the shop for good. This cannot be undone.`} confirm='Delete product' busy={busy} onConfirm={removeProduct} onCancel={() => setDoomed(null)} />}
    </>
  )
}

export default List
