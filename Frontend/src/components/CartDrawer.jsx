import { useShop } from '../context/shop'
import { money } from '../lib/money'
import CartLine from './CartLine'
import Dialog from './Dialog'
import Icon from './Icon'

const CartDrawer = () => {
  const { cartOpen, setCartOpen, lines, count, subtotal, navigate } = useShop()
  const close = () => setCartOpen(false)
  const go = (path) => { close(); navigate(path) }

  return (
    <Dialog open={cartOpen} onClose={close} label='Your cart' className='slide-in ml-auto h-dvh w-full max-w-[29rem]'>
      <div className='flex h-full flex-col px-5 sm:px-8'>
        <div className='flex h-[4.5rem] shrink-0 items-center justify-between'>
          <h2 className='text-2xl'>Your cart{count > 0 && ` (${count})`}</h2>
          <button type='button' className='icon-btn -mr-2.5' aria-label='Close cart' onClick={close}><Icon name='close' /></button>
        </div>
        {lines.length === 0 ? (
          <div className='my-auto pb-24 text-center'>
            <p className='mb-6 text-lg'>Your cart is empty.</p>
            <button type='button' className='btn btn-dark' onClick={() => go('/collection')}>Shop the collection</button>
          </div>
        ) : <>
          <ul className='flex-1 overflow-y-auto border-t border-line'>
            {lines.map((line) => <CartLine key={line.product._id + line.size} line={line} onNavigate={close} />)}
          </ul>
          <div className='shrink-0 border-t border-ink py-6'>
            <div className='flex justify-between text-lg font-semibold'><span>Subtotal</span><span>{money(subtotal)}</span></div>
            <p className='mb-5 text-muted'>Shipping is added at checkout.</p>
            <button type='button' className='btn btn-dark w-full' onClick={() => go('/place-order')}>Check out</button>
            <button type='button' className='btn btn-line mt-3 w-full' onClick={() => go('/cart')}>View cart</button>
          </div>
        </>}
      </div>
    </Dialog>
  )
}

export default CartDrawer
