import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useShop } from '../context/shop'

const Verify = () => {
  const { navigate, token, setCartItems, backendUrl } = useShop()
  const [searchParams] = useSearchParams()
  const sent = useRef(false)

  useEffect(() => {
    if (sent.current) return
    sent.current = true
    const verify = async () => {
      if (!token) return navigate('/login', { replace: true, state: { from: '/orders' } })
      try {
        const body = { success: searchParams.get('success'), orderId: searchParams.get('orderId') }
        const { data } = await axios.post(`${backendUrl}/api/order/verifyStripe`, body, { headers: { token } })
        if (data.success) {
          setCartItems({})
          toast.success('Payment received. Thank you!')
          return navigate('/orders', { replace: true })
        }
        toast.info(data.message || 'Payment was not completed. Your cart is saved.')
      } catch (error) {
        toast.error(error.message)
      }
      navigate('/cart', { replace: true })
    }
    verify()
  }, [token, navigate, setCartItems, backendUrl, searchParams])

  return (
    <div className='wrap flex min-h-[65svh] flex-col items-center justify-center text-center' role='status'>
      <h1 className='h-section'>Checking your payment</h1>
      <div className='skeleton mt-8 h-1 w-56' />
    </div>
  )
}

export default Verify
