import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useShop } from '../context/shop'
import { CATEGORIES } from '../lib/catalog'
import Dialog from './Dialog'
import Icon from './Icon'

const Navbar = () => {
  const { count, token, signOut, navigate, setCartOpen, setSearchOpen } = useShop()
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      // steps out of the way going down, comes back going up
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 400); last = y }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const chosen = pathname === '/collection' ? params.getAll('category') : []
  const links = [
    { to: '/collection', label: 'Shop all', active: pathname === '/collection' && chosen.length === 0 },
    ...CATEGORIES.map((name) => ({ to: `/collection?category=${name}`, label: name, active: chosen.length === 1 && chosen[0] === name })),
    { to: '/about', label: 'About', active: pathname === '/about' },
  ]
  const onBlush = pathname === '/' && !scrolled

  return (
    <header className={`sticky top-0 z-40 transition duration-500 ease-out-soft focus-within:translate-y-0 ${hidden ? '-translate-y-full' : ''} ${onBlush ? 'bg-blush' : 'bg-white shadow-[0_1px_0_var(--color-line)]'}`}>
      <div className='wrap grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center'>
        <nav aria-label='Main' className='hidden items-center gap-7 lg:flex'>
          {links.map(({ to, label, active }) => (
            <Link key={to} to={to} aria-current={active ? 'page' : undefined} className={`link-draw ${active ? 'active' : ''}`}>{label}</Link>
          ))}
        </nav>
        <button type='button' className='icon-btn -ml-2.5 lg:hidden' aria-label='Open menu' aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Icon name='menu' /></button>

        <Link to='/' aria-label='Forever, home'><img src={assets.logo} alt='Forever' className='w-28 mix-blend-multiply sm:w-32' /></Link>

        <div className='-mr-2.5 flex items-center justify-end'>
          <button type='button' className='icon-btn' aria-label='Search' onClick={() => setSearchOpen(true)}><Icon name='search' /></button>
          {token ? (
            <div className='group relative hidden sm:block'>
              <button type='button' className='icon-btn' aria-label='Your account' aria-haspopup='true'><Icon name='user' /></button>
              <div className='invisible absolute right-0 top-full w-44 translate-y-1 border border-line bg-white py-2 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100'>
                <NavLink to='/orders' className='block px-5 py-2.5 hover:bg-mist'>Your orders</NavLink>
                <button type='button' onClick={signOut} className='block w-full px-5 py-2.5 text-left hover:bg-mist'>Sign out</button>
              </div>
            </div>
          ) : (
            <Link to='/login' className='icon-btn max-sm:hidden' aria-label='Sign in'><Icon name='user' /></Link>
          )}
          <button type='button' className='icon-btn relative' aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`} onClick={() => setCartOpen(true)}>
            <Icon name='bag' />
            {count > 0 && <span key={count} className='pop absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-berry px-1 text-[.7rem] font-semibold leading-none text-white'>{count}</span>}
          </button>
        </div>
      </div>

      <Dialog open={menuOpen} onClose={() => setMenuOpen(false)} label='Menu' className='slide-in ml-auto h-dvh w-full max-w-md'>
        <div className='flex h-full flex-col px-5 pb-8'>
          <div className='flex h-[4.5rem] items-center justify-between'>
            <img src={assets.logo} alt='' className='w-28' />
            <button type='button' className='icon-btn -mr-2.5' aria-label='Close menu' onClick={() => setMenuOpen(false)}><Icon name='close' /></button>
          </div>
          <nav aria-label='Menu' className='mt-6 flex flex-col' onClick={(e) => e.target.closest('a') && setMenuOpen(false)}>
            {links.map(({ to, label }) => <Link key={to} to={to} className='font-display py-2.5 text-3xl'>{label}</Link>)}
          </nav>
          <div className='mt-auto flex flex-col' onClick={(e) => e.target.closest('a') && setMenuOpen(false)}>
            <Link to='/contact' className='py-2.5'>Contact</Link>
            {token ? <>
              <Link to='/orders' className='py-2.5'>Your orders</Link>
              <button type='button' className='py-2.5 text-left' onClick={() => { setMenuOpen(false); signOut() }}>Sign out</button>
            </> : <button type='button' className='btn btn-dark mt-4' onClick={() => { setMenuOpen(false); navigate('/login') }}>Sign in</button>}
          </div>
        </div>
      </Dialog>
    </header>
  )
}

export default Navbar
