import { Link } from 'react-router-dom'
import { useShop } from '../context/shop'
import { money } from '../lib/money'

const ProductItem = ({ product }) => {
  const { addToCart } = useShop()
  const [front, back] = product.image

  return (
    <article className='card'>
      <div className='card-photo'>
        <Link to={`/product/${product._id}`} aria-label={product.name}>
          <img src={front} alt={product.name} loading='lazy' />
          {back && <img className='alt' src={back} alt='' loading='lazy' />}
        </Link>
        <div className='quick' role='group' aria-label={`Add ${product.name} to your cart`}>
          {product.sizes.map((size) => (
            <button key={size} type='button' onClick={() => addToCart(product._id, size)} aria-label={`Add size ${size} to cart`}>{size}</button>
          ))}
        </div>
      </div>
      <Link to={`/product/${product._id}`} className='mt-3 flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4' tabIndex={-1}>
        <span className='leading-snug'>{product.name}</span>
        <span className='font-semibold'>{money(product.price)}</span>
      </Link>
    </article>
  )
}

export default ProductItem
