import { ShoppingBag } from 'lucide-react'
import type { Product } from '../types/product'

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className="add-button" onClick={() => onAddToCart(product)} aria-label={`Add ${product.name} to cart`}>
          <ShoppingBag size={17} />
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <strong>${product.price.toFixed(2)}</strong>
      </div>
    </article>
  )
}
