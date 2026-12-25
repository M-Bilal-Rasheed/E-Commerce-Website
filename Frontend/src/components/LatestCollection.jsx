import { Link } from 'react-router-dom'
import { useShop } from '../context/shop'
import { newestFirst } from '../lib/catalog'
import ProductGrid from './ProductGrid'

const LatestCollection = () => {
  const { products } = useShop()
  return (
    <section id='new' className='wrap section scroll-mt-16'>
      <div className='mb-9 flex flex-wrap items-baseline justify-between gap-4'>
        <h2 className='h-section'>New arrivals</h2>
        <Link to='/collection' className='link font-semibold'>Shop all clothing</Link>
      </div>
      <ProductGrid products={newestFirst(products).slice(0, 8)} />
    </section>
  )
}

export default LatestCollection
