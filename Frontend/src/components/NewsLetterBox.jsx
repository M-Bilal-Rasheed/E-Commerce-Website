import { useState } from 'react'
import { toast } from 'react-toastify'
import Icon from './Icon'

const NewsLetterBox = () => {
  const [email, setEmail] = useState('')

  const onSubmitHandler = (event) => {
    event.preventDefault()
    toast.success('Thanks for subscribing!')
    setEmail('')
  }

  return (
    <section className='bg-blush'>
      <div className='wrap grid items-end gap-10 py-16 lg:grid-cols-2 lg:py-24'>
        <div>
          <h2 className='h-section'>Get 20% off when you subscribe</h2>
          <p className='mt-3 max-w-[46ch] text-lg'>New arrivals, style picks and members-only offers, sent to your inbox.</p>
        </div>
        <form onSubmit={onSubmitHandler} className='flex items-end border-b border-ink'>
          <label className='flex-1'>
            <span className='text-sm font-semibold'>Email address</span>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type='email' autoComplete='email' required placeholder='you@example.com' className='min-h-14 w-full bg-transparent text-xl outline-none placeholder:text-ink/60' />
          </label>
          <button type='submit' className='group flex min-h-14 items-center gap-2 pl-4 font-semibold'>Subscribe <Icon name='arrow' size={18} className='transition-transform duration-500 group-hover:translate-x-1.5' /></button>
        </form>
      </div>
    </section>
  )
}

export default NewsLetterBox
