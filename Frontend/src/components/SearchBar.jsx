import { useDeferredValue, useState } from 'react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/shop'
import { browse } from '../lib/catalog'
import { money } from '../lib/money'
import Dialog from './Dialog'
import Icon from './Icon'

const Panel = ({ close }) => {
  const { products, navigate } = useShop()
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query)
  const found = deferred.trim() ? browse(products, { query: deferred }) : []

  const submit = (event) => {
    event.preventDefault()
    if (!query.trim()) return
    navigate(`/collection?q=${encodeURIComponent(query.trim())}`)
    close()
  }

  return (
    <div className='wrap pb-10 pt-4'>
      <form onSubmit={submit} role='search' className='flex items-center gap-3 border-b border-ink'>
        <Icon name='search' size={26} />
        <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} type='search' aria-label='Search products' placeholder='Try "jacket" or "kids top"' className='font-display min-h-16 w-full bg-transparent text-xl outline-none placeholder:text-muted sm:text-3xl [&::-webkit-search-cancel-button]:hidden' />
        <button type='button' className='icon-btn' aria-label='Close search' onClick={close}><Icon name='close' /></button>
      </form>
      <div aria-live='polite'>
        {deferred.trim() && found.length === 0 && <p className='pt-8 text-muted'>Nothing matches “{deferred.trim()}”. Try a shorter word.</p>}
        {found.length > 0 && <>
          <ul className='mt-8 grid grid-cols-3 gap-3 sm:gap-5 lg:grid-cols-6'>
            {found.slice(0, 6).map((product) => (
              <li key={product._id} className='fade'>
                <Link to={`/product/${product._id}`} onClick={close} className='card block text-sm'>
                  <div className='card-photo mb-2'><img src={product.image[0]} alt='' /></div>
                  <span className='line-clamp-2'>{product.name}</span>
                  <span className='font-semibold'>{money(product.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <button type='button' onClick={submit} className='link mt-7 font-semibold'>See all {found.length} results</button>
        </>}
      </div>
    </div>
  )
}

const SearchBar = () => {
  const { searchOpen, setSearchOpen } = useShop()
  const close = () => setSearchOpen(false)
  return (
    <Dialog open={searchOpen} onClose={close} label='Search' className='drop-in max-h-dvh w-full'>
      <Panel close={close} />
    </Dialog>
  )
}

export default SearchBar
