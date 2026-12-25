import { useState } from 'react'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'
import { post } from '../lib/api'

const Login = ({ setToken }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    setBusy(true)
    try {
      const { token } = await post('/api/user/admin', { email, password })
      setToken(token)
    } catch (error) {
      toast.error(error.message)
      setBusy(false)
    }
  }

  return (
    <div className='grid min-h-dvh bg-white lg:grid-cols-[1.15fr_1fr]'>
      <div className='relative flex flex-col justify-between overflow-hidden bg-blush p-6 sm:p-10'>
        <img src={assets.logo} alt='Forever' className='relative z-10 w-32' />
        <img src={assets.hero} alt='' className='absolute bottom-0 right-0 hidden h-[82%] max-w-none lg:block' />
        <p className='font-display relative z-10 mt-10 max-w-[9ch] overflow-hidden text-4xl leading-tight lg:mb-auto lg:mt-16 lg:text-6xl'><span className='line-up block'>Run the shop</span></p>
      </div>
      <div className='flex items-center justify-center px-5 py-12'>
        <form onSubmit={onSubmitHandler} className='pop-in w-full max-w-sm'>
          <h1 className='mb-7 text-3xl'>Admin sign in</h1>
          <label className='field mb-5'><span>Email</span><input className='input' value={email} onChange={(e) => setEmail(e.target.value)} type='email' autoComplete='username' required /></label>
          <label className='field mb-7'><span>Password</span><input className='input' value={password} onChange={(e) => setPassword(e.target.value)} type='password' autoComplete='current-password' required /></label>
          <button className='btn btn-dark w-full' type='submit' disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        </form>
      </div>
    </div>
  )
}

export default Login
