import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { ShopContext } from './shop'
import { cartCount, cartEntries, cartLines, cartSubtotal, changeQuantity, mergeCarts } from '../lib/cart'

const backendUrl = import.meta.env.VITE_BACKEND_URL
const delivery_fee = 10

const readGuestCart = () => {
  try { return JSON.parse(localStorage.getItem('guestCart')) || {} } catch { return {} }
}

const ShopContextProvider = ({ children }) => {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [cartItems, setCartItems] = useState(() => (localStorage.getItem('token') ? {} : readGuestCart()))
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  // The server reads, changes and writes the whole cart, so requests go one at a
  // time: two quick clicks must not overwrite each other.
  const queue = useRef(Promise.resolve())
  const saveCart = useCallback((path, body, authToken) => {
    queue.current = queue.current.then(async () => {
      const { data } = await axios.post(`${backendUrl}/api/cart/${path}`, body, { headers: { token: authToken } })
      if (!data.success) throw new Error(data.message)
    }).catch((error) => { toast.error(error.message) })
    return queue.current
  }, [])

  const loadProducts = useCallback(async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/product/list`)
      if (!data.success) throw new Error(data.message)
      setProducts(data.products)
      setStatus('ready')
    } catch (error) {
      console.log(error)
      setStatus('error')
    }
  }, [])

  const fetchCart = useCallback(async (authToken) => {
    const { data } = await axios.post(`${backendUrl}/api/cart/get`, {}, { headers: { token: authToken } })
    if (!data.success) throw new Error(data.message)
    return data.cartData || {}
  }, [])

  useEffect(() => {
    loadProducts()
    const saved = localStorage.getItem('token')
    if (saved) fetchCart(saved).then(setCartItems).catch((error) => toast.error(error.message))
  }, [loadProducts, fetchCart])

  useEffect(() => {
    if (!token) localStorage.setItem('guestCart', JSON.stringify(cartItems))
  }, [token, cartItems])

  const signIn = async (newToken) => {
    const guest = cartItems
    localStorage.setItem('token', newToken)
    localStorage.removeItem('guestCart')
    setToken(newToken)
    try {
      const saved = await fetchCart(newToken)
      const merged = mergeCarts(saved, guest)
      setCartItems(merged)
      for (const { id, size } of cartEntries(guest)) {
        // "add" first: it creates the line, "update" then sets the exact number
        if (!saved[id]) await saveCart('add', { itemId: id, size }, newToken)
        await saveCart('update', { itemId: id, size, quantity: merged[id][size] }, newToken)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const signOut = () => {
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
    navigate('/login')
  }

  const addToCart = (itemId, size) => {
    if (!size) {
      toast.error('Choose a size first')
      return false
    }
    setCartItems((cart) => changeQuantity(cart, itemId, size, (cart[itemId]?.[size] || 0) + 1))
    setCartOpen(true)
    if (token) saveCart('add', { itemId, size }, token)
    return true
  }

  const updateQuantity = (itemId, size, quantity) => {
    setCartItems((cart) => changeQuantity(cart, itemId, size, quantity))
    if (token) saveCart('update', { itemId, size, quantity }, token)
  }

  const lines = useMemo(() => cartLines(cartItems, products), [cartItems, products])
  const subtotal = cartSubtotal(lines)

  const value = {
    products, status, loadProducts, delivery_fee, backendUrl, navigate,
    token, signIn, signOut,
    lines, count: cartCount(lines), subtotal, total: subtotal > 0 ? subtotal + delivery_fee : 0,
    setCartItems, addToCart, updateQuantity,
    cartOpen, setCartOpen, searchOpen, setSearchOpen,
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export default ShopContextProvider
