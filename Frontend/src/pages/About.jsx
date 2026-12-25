import { Link } from 'react-router-dom'
import { photos } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'
import Photo from '../components/Photo'

const reasons = [
  ['Checked by hand', 'We look over the fabric, seams and fit of each item before it is listed in the shop.'],
  ['Simple to buy', 'Clear prices, one flat delivery fee and cash on delivery if you prefer not to pay online.'],
  ['Easy to return', 'If something is not right, exchange it or send it back within 7 days.'],
]

const About = () => (
  <>
    <div className='wrap pt-10 lg:pt-16'>
      <h1 className='max-w-[17ch] text-[clamp(2.4rem,5.6vw,5rem)]'>Good clothes should be easy to find</h1>
      <Photo src={photos.store} alt='Shopper looking through rails of clothing in a bright store' className='mt-10 aspect-[4/3] sm:aspect-[21/10]' imgClassName='object-[50%_60%]' />
    </div>
    <section className='wrap section grid gap-8 lg:grid-cols-2 lg:gap-20'>
      <h2 className='h-section'>Fairly priced, made to last and all in one place</h2>
      <div className='flex max-w-[62ch] flex-col gap-5 text-lg'>
        <p>Forever brings together everyday essentials and seasonal styles for the whole family. Every product is chosen for its fabric, fit and finish, from cotton tops to winter jackets.</p>
        <p>Our mission is to make shopping simple: clear prices, quality you can trust and support that is there when you need it.</p>
        <Link to='/collection' className='link self-start font-semibold'>Shop the collection</Link>
      </div>
    </section>
    <section className='bg-ink text-white'>
      <div className='wrap section'>
        <h2 className='h-section mb-12'>Why people shop with us</h2>
        <dl className='grid gap-10 md:grid-cols-3 md:gap-14'>
          {reasons.map(([title, text]) => (
            <div key={title} className='border-t border-white/40 pt-5'><dt className='text-xl font-semibold'>{title}</dt><dd className='mt-2 text-white/80'>{text}</dd></div>
          ))}
        </dl>
      </div>
    </section>
    <NewsLetterBox />
  </>
)

export default About
