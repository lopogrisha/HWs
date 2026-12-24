import type { ProductItem } from '../types'
import { ProductCard } from './ProductCard'
import { Section } from './Section'

type MainProps = {
  title: string
  products: ProductItem[]
}

export function Main({ title, products }: MainProps) {
  return (
    <main className="main" id="home">
      <h1>{title}</h1>
      <p>First project on React</p>
      <p>Second test paragraph</p>
      <p>Third test paragraph</p>

      <Section title="Product catalog" className="catalog" >
        <div className="products" id="catalog">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Section>
    </main>
  )
}