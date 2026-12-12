import type { Product } from '../types/product'

export const products: Product[] = [
  {
    id: 'everyday-tote',
    name: 'Everyday Tote',
    description: 'A minimal carry-all for daily essentials.',
    price: 39,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=900&q=85',
    badge: 'Bestseller',
  },
  {
    id: 'classic-sneakers',
    name: 'Classic Sneakers',
    description: 'Clean lines and comfort for every day.',
    price: 79,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85',
  },
  {
    id: 'daily-watch',
    name: 'Daily Watch',
    description: 'A timeless detail for your everyday look.',
    price: 119,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=85',
  },
  {
    id: 'studio-headphones',
    name: 'Studio Headphones',
    description: 'Immersive sound in a considered design.',
    price: 149,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85',
    badge: 'New',
  },
]
