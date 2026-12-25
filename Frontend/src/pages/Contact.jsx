import { photos } from '../assets/assets'
import Photo from '../components/Photo'

const Contact = () => (
  <div className='wrap grid gap-10 pb-24 pt-10 lg:grid-cols-2 lg:gap-20 lg:pt-16'>
    <div className='flex flex-col'>
      <h1 className='h-page'>Talk to us</h1>
      <p className='mt-4 max-w-[44ch] text-lg text-muted'>Questions about a size, an order or a return? Call or write and we will help.</p>
      <dl className='mt-10 flex flex-col gap-7 text-lg'>
        <div><dt className='text-base text-muted'>Phone</dt><dd><a className='link font-semibold' href='tel:+14155550132'>(415) 555-0132</a></dd></div>
        <div><dt className='text-base text-muted'>Email</dt><dd><a className='link font-semibold' href='mailto:admin@forever.com'>admin@forever.com</a></dd></div>
        <div><dt className='text-base text-muted'>Store</dt><dd>54709 Willms Station, Suite 350<br />Washington, USA</dd></div>
      </dl>
      <div className='mt-12 border-t border-line pt-8'>
        <h2 className='text-2xl'>Work at Forever</h2>
        <p className='mb-6 mt-2 text-muted'>Ask about our teams and current openings.</p>
        <a href='mailto:admin@forever.com?subject=Jobs%20at%20Forever' className='btn btn-line'>Email us about jobs</a>
      </div>
    </div>
    <Photo src={photos.store} alt='Shopper looking through rails of clothing in a bright store' className='aspect-[4/5] max-h-[46rem] w-full' imgClassName='object-[62%_50%]' />
  </div>
)

export default Contact
