import { useShop } from '../context/shop'
import { relatedTo } from '../lib/catalog'
import ProductGrid from './ProductGrid'

const RelatedProducts = ({ product }) => {
  const { products } = useShop()
  const related = relatedTo(product, products)
  if (related.length === 0) return null
  return (
    <section className='wrap section'>
      <h2 className='h-section mb-9'>You may also like</h2>
      <ProductGrid products={related} />
    </section>
  )
}

export default RelatedProducts
