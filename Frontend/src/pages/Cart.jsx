import { Link } from 'react-router-dom'
import { useShop } from '../context/shop'
import CartLine from '../components/CartLine'
import CartTotal from '../components/CartTotal'

const Cart = () => {
  const { lines, status, navigate } = useShop()

  return (
    <div className='wrap pb-24 pt-10 lg:pt-16'>
      <h1 className='h-page'>Your cart</h1>
      {status === 'loading' ? <div className='skeleton mt-10 h-40' /> : lines.length === 0 ? (
        <div className='py-24 text-center'>
          <p className='mb-6 text-lg'>Your cart is empty.</p>
          <Link to='/collection' className='btn btn-dark'>Shop the collection</Link>
        </div>
      ) : (
        <div className='mt-10 grid gap-12 lg:grid-cols-[1fr_24rem] lg:gap-20'>
          <ul className='border-t border-line'>
            {lines.map((line) => <CartLine key={line.product._id + line.size} line={line} />)}
          </ul>
          <aside className='bg-mist p-7 lg:sticky lg:top-28 lg:self-start'>
            <h2 className='mb-6 text-2xl'>Order summary</h2>
            <CartTotal />
            <button type='button' onClick={() => navigate('/place-order')} className='btn btn-dark mt-7 w-full'>Check out</button>
          </aside>
        </div>
      )}
    </div>
  )
}

export default Cart
