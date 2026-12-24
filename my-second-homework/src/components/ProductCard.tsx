import type { ProductItem } from '../types'

type ProductCardProps = {
  product: ProductItem
  currency?: string
}

export function ProductCard({ product, currency = '₴' }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-badges">
        {product.sale && <span className="badge sale">SALE</span>}
        {product.isNew && <span className="badge new">NEW</span>}
      </div>
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <strong className="price">{product.price} {currency}</strong>
      <p className={product.inStock ? 'stock available' : 'stock unavailable'}>
        {product.inStock ? 'In stock' : 'Out of stock'}
      </p>
    </article>
  )
}