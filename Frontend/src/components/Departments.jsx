import { Link } from 'react-router-dom'
import { photos } from '../assets/assets'
import Icon from './Icon'

const departments = [
  { name: 'Women', photo: photos.women, alt: 'Woman in a linen shirt and a rust satin skirt', at: '50% 20%' },
  { name: 'Men', photo: photos.men, alt: 'Man in a washed denim jacket and white T-shirt', at: '50% 25%' },
  { name: 'Kids', photo: photos.kids, alt: 'Boy in a grey sweatshirt and green trousers', at: '50% 40%' },
]

const Departments = () => (
  <section aria-label='Shop by department' className='flex flex-col gap-1 pt-1 md:h-[min(88svh,54rem)] md:flex-row'>
    {departments.map(({ name, photo, alt, at }) => (
      <Link key={name} to={`/collection?category=${name}`} className='panel max-md:aspect-[5/4] max-md:flex-none'>
        <img src={photo} alt={alt} style={{ objectPosition: at }} loading='lazy' />
        <span className='panel-text'>
          <span className='font-display block text-4xl lg:text-5xl'>{name}</span>
          <span className='panel-more mt-2'>Shop {name.toLowerCase()} <Icon name='arrow' size={18} /></span>
        </span>
      </Link>
    ))}
  </section>
)

export default Departments
