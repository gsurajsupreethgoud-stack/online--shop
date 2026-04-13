const express = require('express')
const router = express.Router()

// Mock products data
const products = [
  {
    id: 1,
    name: 'Fresh Apples',
    category: 'fruits',
    price: 120,
    originalPrice: 150,
    rating: 4.5,
    reviews: 234,
    image: 'https://via.placeholder.com/500x500/FF6B6B/ffffff?text=Fresh+Apples',
    description: 'Fresh, juicy apples sourced directly from farms',
    inStock: true
  },
  {
    id: 2,
    name: 'Organic Milk',
    category: 'dairy',
    price: 65,
    originalPrice: 80,
    rating: 4.8,
    reviews: 512,
    image: 'https://via.placeholder.com/500x500/4ECDC4/ffffff?text=Organic+Milk',
    description: 'Pure organic milk from grass-fed cows',
    inStock: true
  },
  {
    id: 3,
    name: 'Brown Bread',
    category: 'bakery',
    price: 45,
    originalPrice: 60,
    rating: 4.3,
    reviews: 189,
    image: 'https://via.placeholder.com/500x500/A67C52/ffffff?text=Brown+Bread',
    description: 'Freshly baked whole wheat brown bread',
    inStock: true
  },
  {
    id: 4,
    name: 'Tomatoes',
    category: 'vegetables',
    price: 30,
    originalPrice: 45,
    rating: 4.6,
    reviews: 156,
    image: 'https://via.placeholder.com/500x500/E74C3C/ffffff?text=Fresh+Tomatoes',
    description: 'Fresh red tomatoes, picked today',
    inStock: true
  },
  {
    id: 5,
    name: 'Bananas',
    category: 'fruits',
    price: 40,
    originalPrice: 50,
    rating: 4.7,
    reviews: 423,
    image: 'https://via.placeholder.com/500x500/F1C40F/ffffff?text=Bananas',
    description: 'Sweet and ripe bananas, perfect for breakfast',
    inStock: true
  },
  {
    id: 6,
    name: 'Carrot',
    category: 'vegetables',
    price: 25,
    originalPrice: 35,
    rating: 4.4,
    reviews: 234,
    image: 'https://via.placeholder.com/500x500/E67E22/ffffff?text=Fresh+Carrot',
    description: 'Fresh crunchy carrots, nutrient-rich',
    inStock: true
  },
  {
    id: 7,
    name: 'Chicken Breast',
    category: 'meat',
    price: 350,
    originalPrice: 450,
    rating: 4.6,
    reviews: 321,
    image: 'https://via.placeholder.com/500x500/D4A574/ffffff?text=Chicken+Breast',
    description: 'Fresh boneless chicken breast from certified farms',
    inStock: true
  },
  {
    id: 8,
    name: 'Cheddar Cheese',
    category: 'dairy',
    price: 280,
    originalPrice: 350,
    rating: 4.5,
    reviews: 167,
    image: 'https://via.placeholder.com/500x500/F4A460/ffffff?text=Cheddar+Cheese',
    description: 'Premium aged cheddar cheese block',
    inStock: true
  }
]

// GET all products
router.get('/', (req, res) => {
  const { category, sortBy, minPrice, maxPrice } = req.query

  let filtered = [...products]

  // Filter by category
  if (category && category !== 'all') {
    filtered = filtered.filter(p => p.category === category)
  }

  // Filter by price
  if (minPrice) {
    filtered = filtered.filter(p => p.price >= parseInt(minPrice))
  }
  if (maxPrice) {
    filtered = filtered.filter(p => p.price <= parseInt(maxPrice))
  }

  // Sort
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price)
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price)
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating)
  }

  res.json({
    success: true,
    count: filtered.length,
    data: filtered
  })
})

// GET single product
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id))

  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Product not found'
    })
  }

  res.json({
    success: true,
    data: product
  })
})

// POST create product (for admin)
router.post('/', (req, res) => {
  // This would be implemented with database
  const { name, category, price, description } = req.body

  if (!name || !category || !price) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields'
    })
  }

  const newProduct = {
    id: products.length + 1,
    ...req.body,
    rating: 0,
    reviews: 0,
    inStock: true
  }

  products.push(newProduct)

  res.status(201).json({
    success: true,
    message: 'Product created',
    data: newProduct
  })
})

module.exports = router
