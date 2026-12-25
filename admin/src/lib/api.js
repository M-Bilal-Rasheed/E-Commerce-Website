import axios from 'axios'

const backendUrl = import.meta.env.VITE_BACKEND_URL
let onSignedOut = () => {}
export const whenSignedOut = (callback) => { onSignedOut = callback }

// Every admin request goes through here. The admin token lasts one day; once it
// is refused the panel goes back to the sign-in page instead of showing errors.
export const post = async (path, body, token) => {
  const { data } = await axios.post(backendUrl + path, body, { headers: token ? { token } : {} })
  if (data.success) return data
  if (token && /^(jwt|invalid token|invalid signature|not authorized)/i.test(data.message)) {
    onSignedOut()
    throw new Error('Your session has ended. Sign in again.')
  }
  throw new Error(data.message)
}

export const getProducts = async () => {
  const { data } = await axios.get(`${backendUrl}/api/product/list`)
  if (!data.success) throw new Error(data.message)
  return [...data.products].sort((a, b) => b.date - a.date)
}

export const getOrders = async (token) => {
  const { orders } = await post('/api/order/list', {}, token)
  return [...orders].sort((a, b) => b.date - a.date)
}
