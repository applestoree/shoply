import { useMemo, useState } from 'react'
import { ArrowRight, Search, ShoppingBag, Store } from 'lucide-react'
import ProductCard from './components/ProductCard'
import { products } from './data/products'
import type { Product } from './types/product'

export default function App() {
  const [query, setQuery] = useState('')
  const [cartCount, setCartCount] = useState(0)
  const [category, setCategory] = useState('All')

  const categories = ['All', ...new Set(products.map((product) => product.category))]
  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase())
    const matchesCategory = category === 'All' || product.category === category
    return matchesQuery && matchesCategory
  }), [query, category])

  const addToCart = (_product: Product) => setCartCount((count) => count + 1)

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#home"><Store size={22} /> shoply<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#about">About</a>
        </nav>
        <button className="cart-button" aria-label={`Shopping cart with ${cartCount} items`}>
          <ShoppingBag size={19} /><span>Cart</span><b>{cartCount}</b>
        </button>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">CURATED FOR EVERYDAY</span>
            <h1>Find your next<br /><em>favorite thing.</em></h1>
            <p>Thoughtful essentials, timeless design, and little things that make every day better.</p>
            <a className="primary-button" href="#products">Explore collection <ArrowRight size={17} /></a>
          </div>
          <div className="hero-art" role="img" aria-label="Curated lifestyle products">
            <div className="hero-note">THE NEW<br />EVERYDAY</div>
          </div>
        </section>

        <section className="catalog section" id="products">
          <div className="section-heading">
            <div><span className="eyebrow">THE COLLECTION</span><h2>Shop the edit</h2></div>
            <label className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" /></label>
          </div>
          <div className="category-list" aria-label="Filter by category">
            {categories.map((item) => <button key={item} className={category === item ? 'category active' : 'category'} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="product-grid">
            {filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAddToCart={addToCart} />)}
          </div>
          {filteredProducts.length === 0 && <p className="empty-state">No products match your search.</p>}
        </section>

        <section className="about section" id="about">
          <span className="eyebrow">A LITTLE ABOUT US</span>
          <h2>Good things, chosen well.</h2>
          <p>Shoply is a flexible storefront foundation. Connect your own product catalog, checkout, and backend when you're ready.</p>
        </section>
      </main>

      <footer className="site-footer"><a className="brand" href="#home">shoply<span>.</span></a><span>© {new Date().getFullYear()} Shoply. Built for good finds.</span></footer>
    </div>
  )
}
