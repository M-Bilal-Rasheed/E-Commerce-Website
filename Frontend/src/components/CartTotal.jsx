import { useShop } from '../context/shop'
import { money } from '../lib/money'

const CartTotal = () => {
  const { subtotal, total, delivery_fee } = useShop()
  return (
    <dl className='flex flex-col gap-3'>
      <div className='flex justify-between'><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
      <div className='flex justify-between'><dt>Shipping</dt><dd>{money(subtotal > 0 ? delivery_fee : 0)}</dd></div>
      <div className='flex justify-between border-t border-ink pt-4 text-xl font-semibold'><dt>Total</dt><dd>{money(total)}</dd></div>
    </dl>
  )
}

export default CartTotal
