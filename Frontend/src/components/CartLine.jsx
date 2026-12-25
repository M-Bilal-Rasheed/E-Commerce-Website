import { Link } from 'react-router-dom'
import { useShop } from '../context/shop'
import { money } from '../lib/money'
import Icon from './Icon'

const CartLine = ({ line: { product, size, quantity }, onNavigate }) => {
  const { updateQuantity } = useShop()
  const set = (next) => updateQuantity(product._id, size, next)

  return (
    <li className='fade flex gap-4 border-b border-line py-5 sm:gap-6'>
      <Link to={`/product/${product._id}`} onClick={onNavigate} className='w-24 shrink-0 self-start bg-mist'>
        <img src={product.image[0]} alt={product.name} className='aspect-[4/5] w-full object-cover' />
      </Link>
      <div className='flex min-w-0 flex-1 flex-col'>
        <div className='flex justify-between gap-4'>
          <Link to={`/product/${product._id}`} onClick={onNavigate} className='font-medium leading-snug'>{product.name}</Link>
          <span className='font-semibold'>{money(product.price * quantity)}</span>
        </div>
        <p className='mt-1 text-muted'>Size {size}</p>
        <div className='mt-auto flex items-center justify-between pt-3'>
          <div className='flex items-center border border-line'>
            <button type='button' className='grid h-11 w-11 place-items-center hover:bg-mist disabled:opacity-30' disabled={quantity <= 1} onClick={() => set(quantity - 1)} aria-label='One fewer'><Icon name='minus' size={16} /></button>
            <span className='min-w-7 text-center tabular-nums' aria-label={`Quantity ${quantity}`}>{quantity}</span>
            <button type='button' className='grid h-11 w-11 place-items-center hover:bg-mist disabled:opacity-30' disabled={quantity >= 100} onClick={() => set(quantity + 1)} aria-label='One more'><Icon name='plus' size={16} /></button>
          </div>
          <button type='button' className='min-h-11 text-muted hover:text-ink' onClick={() => set(0)} aria-label={`Remove ${product.name}, size ${size}`}><span className='link'>Remove</span></button>
        </div>
      </div>
    </li>
  )
}

export default CartLine
