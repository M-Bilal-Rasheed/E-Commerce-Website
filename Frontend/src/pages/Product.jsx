import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useShop } from '../context/shop'
import { money } from '../lib/money'
import Icon from '../components/Icon'
import RelatedProducts from '../components/RelatedProducts'
import NotFound from './NotFound'

const Fold = ({ title, open, children }) => (
  <details className='fold' open={open}>
    <summary>{title}<Icon name='plus' size={18} /></summary>
    <div className='pb-5 text-muted'>{children}</div>
  </details>
)

const Details = ({ product }) => {
  const { addToCart } = useShop()
  const [shown, setShown] = useState(0)
  const [size, setSize] = useState('')
  const [missing, setMissing] = useState(false)

  const add = () => {
    setMissing(!size)
    if (size) addToCart(product._id, size)
  }

  return (
    <>
      <div className='wrap grid gap-8 pt-6 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pt-10'>
        <div className={`flex flex-col-reverse gap-3 ${product.image.length > 1 ? 'md:grid md:grid-cols-[5.5rem_1fr]' : ''}`}>
          {product.image.length > 1 && (
            <div className='flex gap-3 md:flex-col'>
              {product.image.map((src, i) => (
                <button key={src} type='button' onClick={() => setShown(i)} aria-label={`Show photo ${i + 1}`} aria-pressed={shown === i} className={`w-20 bg-mist transition-opacity duration-300 md:w-full ${shown === i ? 'outline-1 outline-offset-2 outline-ink' : 'opacity-65 hover:opacity-100'}`}>
                  <img src={src} alt='' className='aspect-[4/5] w-full object-cover' />
                </button>
              ))}
            </div>
          )}
          <div className='aspect-[4/5] max-h-[52rem] w-full overflow-hidden bg-mist'>
            <img key={shown} src={product.image[shown]} alt={product.name} className='fade h-full w-full object-cover' />
          </div>
        </div>

        <div className='lg:sticky lg:top-28 lg:self-start'>
          <nav aria-label='Breadcrumb' className='text-muted'>
            <Link to={`/collection?category=${product.category}`} className='link-draw'>{product.category}</Link>
          </nav>
          <h1 className='mt-3 text-[clamp(1.9rem,3.2vw,2.9rem)]'>{product.name}</h1>
          <p className='mt-4 text-2xl font-semibold'>{money(product.price)}</p>

          <fieldset className='mt-9'>
            <legend className='mb-3 font-semibold'>Size</legend>
            <div className='flex flex-wrap gap-2'>
              {product.sizes.map((item) => (
                <button key={item} type='button' className='chip min-w-14 font-semibold' aria-pressed={size === item} onClick={() => { setSize(item); setMissing(false) }}>{item}</button>
              ))}
            </div>
            <p role='alert' className='mt-2 min-h-6 text-berry'>{missing && 'Choose a size first.'}</p>
          </fieldset>

          <button type='button' onClick={add} className='btn btn-dark mt-3 w-full'>Add to cart</button>

          <div className='mt-9 border-t border-line'>
            <Fold title='Description' open>{product.description}</Fold>
            <Fold title='Delivery and payment'>Delivery costs a flat $10 per order. Pay cash when it arrives, or by card at checkout.</Fold>
            <Fold title='Returns and exchanges'>Easy returns and exchanges within 7 days of delivery.</Fold>
          </div>
        </div>
      </div>
      <RelatedProducts product={product} />
    </>
  )
}

const Product = () => {
  const { productId } = useParams()
  const { products, status, loadProducts } = useShop()
  const product = products.find((item) => item._id === productId)

  if (product) return <Details key={productId} product={product} />
  if (status === 'loading') {
    return (
      <div className='wrap grid gap-8 pt-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16' aria-label='Loading product'>
        <div className='skeleton aspect-[4/5] max-h-[52rem]' />
        <div><div className='skeleton h-12 w-3/4' /><div className='skeleton mt-5 h-7 w-24' /></div>
      </div>
    )
  }
  if (status === 'error') {
    return (
      <div className='wrap py-32 text-center'>
        <p className='mb-5 text-lg'>This product could not be loaded. Check your connection and try again.</p>
        <button type='button' className='btn btn-dark' onClick={loadProducts}>Try again</button>
      </div>
    )
  }
  return <NotFound title='This product is no longer available' message='It may have sold out or been removed from the shop.' />
}

export default Product
