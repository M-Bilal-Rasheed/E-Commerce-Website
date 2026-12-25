import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { photos } from '../assets/assets'
import { useShop } from '../context/shop'

const Login = () => {
  const { token, signIn, navigate, backendUrl } = useShop()
  const { state } = useLocation()
  const [creating, setCreating] = useState(false)
  const [busy, setBusy] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const next = state?.from || '/'

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    setBusy(true)
    try {
      const { data } = creating
        ? await axios.post(`${backendUrl}/api/user/register`, { name, email, password })
        : await axios.post(`${backendUrl}/api/user/login`, { email, password })
      if (data.success) await signIn(data.token)
      else toast.error(data.message)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    if (token) navigate(next, { replace: true })
  }, [token, navigate, next])

  return (
    <div className='grid lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-2'>
      <img src={photos.hoodie} alt='Woman in a grey hooded sweatshirt' className='hidden h-full max-h-[calc(100svh-4.5rem)] w-full object-cover object-[50%_25%] lg:block' />
      <div className='flex items-center justify-center px-4 py-16 sm:px-10'>
        <form onSubmit={onSubmitHandler} className='w-full max-w-md'>
          <h1 className='h-section mb-2'>{creating ? 'Create your account' : 'Sign in'}</h1>
          <p className='mb-8 text-muted'>{creating ? 'Save your cart and follow your orders.' : 'Welcome back. Your cart and orders are waiting.'}</p>
          <div className='flex flex-col gap-5'>
            {creating && <label className='field fade'><span>Name</span><input value={name} onChange={(e) => setName(e.target.value)} type='text' autoComplete='name' required /></label>}
            <label className='field'><span>Email</span><input value={email} onChange={(e) => setEmail(e.target.value)} type='email' autoComplete='email' required /></label>
            <label className='field'><span>Password{creating && ' (8 characters or more)'}</span><input value={password} onChange={(e) => setPassword(e.target.value)} type='password' minLength={creating ? 8 : undefined} autoComplete={creating ? 'new-password' : 'current-password'} required /></label>
          </div>
          <button type='submit' disabled={busy} className='btn btn-dark mt-7 w-full'>{busy ? 'One moment…' : creating ? 'Create account' : 'Sign in'}</button>
          <p className='mt-6 text-center'>
            {creating ? 'Already have an account?' : 'New to Forever?'}{' '}
            <button type='button' className='min-h-11 font-semibold' onClick={() => setCreating(!creating)}><span className='link'>{creating ? 'Sign in' : 'Create an account'}</span></button>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
