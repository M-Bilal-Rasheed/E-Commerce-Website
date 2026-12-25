import { Link } from 'react-router-dom'
import { photos } from '../assets/assets'
import Icon from './Icon'

const Hero = () => (
  <section className='relative overflow-hidden bg-blush'>
    <div className='wrap relative z-10 flex flex-col justify-center pt-8 lg:min-h-[max(34rem,calc(100svh-4.5rem))] lg:py-16'>
      <h1 className='text-[clamp(2.9rem,7.1vw,7rem)] leading-[1.02]'>
        <span className='line'><span>Clothing</span></span>
        <span className='line'><span>made to be</span></span>
        <span className='line'><span>worn for years</span></span>
      </h1>
      <p className='rise mt-6 max-w-[25rem] text-lg'>Everyday pieces for women, men and kids. Pay cash on delivery and return within 7 days.</p>
      <div className='rise mt-8 flex flex-wrap items-center gap-x-8 gap-y-4'>
        <Link to='/collection' className='btn btn-dark'>Shop the collection <Icon name='arrow' size={18} /></Link>
        <a href='#new' className='link font-semibold'>See what’s new</a>
      </div>
    </div>
    <img src={photos.hero} alt='Model with a blonde bob in a sheer black scarf' fetchPriority='high' className='hero-photo -mt-6 w-full lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:h-full lg:w-[62%] lg:object-cover lg:object-[60%_30%] lg:[mask-image:linear-gradient(to_right,transparent,#000_18%)]' />
  </section>
)

export default Hero
