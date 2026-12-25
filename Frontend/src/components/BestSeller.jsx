import { useRef } from 'react'
import { useShop } from '../context/shop'
import Icon from './Icon'
import ProductItem from './ProductItem'

const BestSeller = () => {
  const { products } = useShop()
  const rail = useRef(null)
  const best = products.filter((product) => product.bestseller).slice(0, 10)
  if (best.length === 0) return null

  const move = (direction) => rail.current.scrollBy({ left: direction * rail.current.clientWidth * 0.7, behavior: 'smooth' })

  return (
    <section className='wrap section'>
      <div className='mb-9 flex items-center justify-between gap-4'>
        <h2 className='h-section'>Best sellers</h2>
        {best.length > 3 && (
          <div className='flex gap-2'>
            <button type='button' className='icon-btn border border-line hover:border-ink' onClick={() => move(-1)} aria-label='Previous best sellers'><Icon name='back' size={18} /></button>
            <button type='button' className='icon-btn border border-line hover:border-ink' onClick={() => move(1)} aria-label='More best sellers'><Icon name='arrow' size={18} /></button>
          </div>
        )}
      </div>
      <div ref={rail} className='rail' tabIndex={0} role='group' aria-label='Best sellers'>
        {best.map((product) => <ProductItem key={product._id} product={product} />)}
      </div>
    </section>
  )
}

export default BestSeller
