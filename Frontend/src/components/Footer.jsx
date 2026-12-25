import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import { CATEGORIES } from '../lib/catalog'

const Footer = () => (
  <footer className='bg-ink text-white'>
    <div className='wrap grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-[2fr_1fr_1fr_1.3fr]'>
      <div className='max-lg:col-span-2'>
        <img src={assets.logo} alt='Forever' className='w-36 brightness-0 invert' />
        <p className='mt-5 max-w-[34ch] text-white/75'>Comfortable, well-made clothing for women, men and kids, delivered to your door with easy returns.</p>
      </div>
      <nav aria-label='Shop' className='flex flex-col items-start'>
        <p className='mb-2 font-semibold'>Shop</p>
        <Link to='/collection' className='link-draw my-1.5'>All clothing</Link>
        {CATEGORIES.map((name) => <Link key={name} to={`/collection?category=${name}`} className='link-draw my-1.5'>{name}</Link>)}
      </nav>
      <nav aria-label='Company' className='flex flex-col items-start'>
        <p className='mb-2 font-semibold'>Company</p>
        <Link to='/about' className='link-draw my-1.5'>About</Link>
        <Link to='/contact' className='link-draw my-1.5'>Contact</Link>
        <Link to='/orders' className='link-draw my-1.5'>Your orders</Link>
      </nav>
      <div className='col-span-2 flex flex-col items-start lg:col-span-1'>
        <p className='mb-2 font-semibold'>Talk to us</p>
        <a href='tel:+14155550132' className='link-draw my-1.5'>(415) 555-0132</a>
        <a href='mailto:admin@forever.com' className='link-draw my-1.5'>admin@forever.com</a>
      </div>
    </div>
    <p className='wrap border-t border-white/20 py-6 text-sm text-white/70'>© {new Date().getFullYear()} Forever. All rights reserved. Lifestyle photographs from Pexels.</p>
  </footer>
)

export default Footer
