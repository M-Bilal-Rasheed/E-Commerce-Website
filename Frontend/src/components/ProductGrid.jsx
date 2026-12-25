import { useShop } from '../context/shop'
import ProductItem from './ProductItem'

const ProductGrid = ({ products, skeletons = 8 }) => {
  const { status, loadProducts } = useShop()

  if (status === 'error') {
    return (
      <div className='bg-mist px-6 py-16 text-center'>
        <p className='mb-5'>The products could not be loaded. Check your connection and try again.</p>
        <button type='button' className='btn btn-dark' onClick={loadProducts}>Try again</button>
      </div>
    )
  }

  return (
    <div className='grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4'>
      {status === 'loading'
        ? Array.from({ length: skeletons }, (_, i) => (
          <div key={i} aria-hidden='true'>
            <div className='skeleton aspect-[4/5]' />
            <div className='skeleton mt-3 h-4 w-3/4' />
          </div>))
        : products.map((product) => <ProductItem key={product._id} product={product} />)}
    </div>
  )
}

export default ProductGrid
