import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { assets } from '../assets/assets'
import { useShop } from '../context/shop'
import CartTotal from '../components/CartTotal'
import { money } from '../lib/money'

const fields = [
  { name: 'firstName', label: 'First name', autoComplete: 'given-name', half: true },
  { name: 'lastName', label: 'Last name', autoComplete: 'family-name', half: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  { name: 'street', label: 'Street address', autoComplete: 'street-address' },
  { name: 'city', label: 'City', autoComplete: 'address-level2', half: true },
  { name: 'state', label: 'State or province', autoComplete: 'address-level1', half: true },
  { name: 'zipcode', label: 'Postal code', autoComplete: 'postal-code', half: true },
  { name: 'country', label: 'Country', autoComplete: 'country-name', half: true },
]

const EMPTY = Object.fromEntries(fields.map(({ name }) => [name, '']))

const Placeorder = () => {
  const { navigate, backendUrl, token, lines, status, total, setCartItems } = useShop()
  const [method, setMethod] = useState('cod')
  const [busy, setBusy] = useState(false)
  const [address, setAddress] = useState(() => ({ ...EMPTY, ...JSON.parse(sessionStorage.getItem('address') || '{}') }))

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    if (!token) {
      // keep what was typed for when they come back from the sign-in page
      sessionStorage.setItem('address', JSON.stringify(address))
      toast.info('Sign in to place your order. Your cart is saved.')
      navigate('/login', { state: { from: '/place-order' } })
      return
    }

    setBusy(true)
    try {
      // the server looks up names and prices itself
      const items = lines.map(({ product, size, quantity }) => ({ _id: product._id, size, quantity }))
      const { data } = await axios.post(`${backendUrl}/api/order/${method === 'cod' ? 'place' : 'stripe'}`, { address, items, amount: total }, { headers: { token } })
      if (!data.success) throw new Error(data.message)
      if (method === 'stripe') {
        window.location.replace(data.session_url)
        return
      }
      sessionStorage.removeItem('address')
      setCartItems({})
      toast.success('Your order is placed')
      navigate('/orders')
    } catch (error) {
      toast.error(error.message)
    }
    setBusy(false)
  }

  if (status === 'ready' && lines.length === 0) {
    return (
      <div className='wrap flex min-h-[60svh] flex-col items-center justify-center py-24 text-center'>
        <h1 className='h-page mb-8'>Your cart is empty</h1>
        <Link to='/collection' className='btn btn-dark'>Shop the collection</Link>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmitHandler} className='wrap grid gap-12 pb-24 pt-10 lg:grid-cols-[1fr_27rem] lg:gap-20 lg:pt-16'>
      <div>
        <h1 className='h-page mb-10'>Checkout</h1>
        <h2 className='mb-5 text-2xl'>Delivery address</h2>
        <div className='grid grid-cols-2 gap-x-4 gap-y-5'>
          {fields.map(({ name, label, type = 'text', autoComplete, half }) => (
            <label key={name} className={`field ${half ? 'max-sm:col-span-2' : 'col-span-2'}`}>
              <span>{label}</span>
              <input name={name} type={type} autoComplete={autoComplete} required value={address[name]} onChange={(e) => setAddress({ ...address, [name]: e.target.value })} />
            </label>
          ))}
        </div>

        <fieldset className='mt-12'>
          <legend className='font-display mb-5 text-2xl'>Payment</legend>
          <div className='grid gap-3 sm:grid-cols-2'>
            {[['cod', 'Cash on delivery'], ['stripe', 'Card']].map(([value, label]) => (
              <label key={value} className={`flex min-h-16 cursor-pointer items-center gap-3 border px-5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 ${method === value ? 'border-ink bg-mist' : 'border-line hover:border-ink'}`}>
                <input type='radio' name='method' value={value} checked={method === value} onChange={() => setMethod(value)} className='h-4 w-4 accent-ink' />
                <span className='font-semibold'>{label}</span>
                {value === 'stripe' && <img src={assets.stripe_logo} alt='Stripe' className='ml-auto h-5' />}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className='bg-mist p-7 lg:sticky lg:top-28 lg:self-start'>
        <h2 className='mb-6 text-2xl'>Your order</h2>
        <ul className='mb-6 flex max-h-80 flex-col gap-4 overflow-y-auto'>
          {lines.map(({ product, size, quantity }) => (
            <li key={product._id + size} className='flex gap-4'>
              <img src={product.image[0]} alt='' className='aspect-[4/5] w-14 shrink-0 self-start object-cover' />
              <div className='flex-1 leading-snug'><p>{product.name}</p><p className='text-muted'>Size {size}, quantity {quantity}</p></div>
              <span className='font-semibold'>{money(product.price * quantity)}</span>
            </li>
          ))}
        </ul>
        <CartTotal />
        <button type='submit' disabled={busy || lines.length === 0} className='btn btn-dark mt-7 w-full'>{busy ? 'One moment…' : method === 'cod' ? 'Place order' : 'Continue to payment'}</button>
      </aside>
    </form>
  )
}

export default Placeorder
