import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import Icon from './Icon'

const links = [
  { to: '/', label: 'Dashboard', icon: 'home' },
  { to: '/orders', label: 'Orders', icon: 'orders' },
  { to: '/list', label: 'Products', icon: 'products' },
  { to: '/add', label: 'Add product', icon: 'plus' },
]

const Sidebar = ({ signOut }) => (
  <>
    <aside className='sticky top-0 hidden h-dvh flex-col border-r border-line bg-white px-4 py-7 lg:flex'>
      <img src={assets.logo} alt='Forever Admin' className='mb-9 ml-3.5 w-32' />
      <nav aria-label='Main' className='flex flex-col gap-1'>
        {links.map(({ to, label, icon }) => <NavLink key={to} to={to} end className='side-link'><Icon name={icon} size={20} />{label}</NavLink>)}
      </nav>
      <button type='button' onClick={signOut} className='side-link mt-auto'><Icon name='exit' size={20} />Sign out</button>
    </aside>

    {/* phone and tablet */}
    <header className='flex items-center justify-between bg-ink px-4 py-2 sm:px-8 lg:hidden'>
      <img src={assets.logo} alt='Forever Admin' className='w-28 brightness-0 invert' />
      <button type='button' onClick={signOut} className='icon-btn text-white' aria-label='Sign out'><Icon name='exit' size={20} /></button>
    </header>
    <nav aria-label='Main' className='fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 bg-ink lg:hidden'>
      {links.map(({ to, label, icon }) => (
        <NavLink key={to} to={to} end className={({ isActive }) => `flex min-h-16 flex-col items-center justify-center gap-1 text-xs ${isActive ? 'bg-blush font-semibold text-ink' : 'text-white/80'}`}><Icon name={icon} size={20} />{label}</NavLink>
      ))}
    </nav>
  </>
)

export default Sidebar
