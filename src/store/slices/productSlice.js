import { createSlice } from '@reduxjs/toolkit'

const mockProducts = [
  {
    id: 1,
    name: 'Fresh Apples',
    category: 'fruits',
    price: 120,
    originalPrice: 150,
    rating: 4.5,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1560806e614371-a3c6b60b8dfa?w=500&h=500&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1577003833154-a92bbd0d8ac7?w=500&h=500&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1599599810694-b3a7dd56d233?w=500&h=500&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1571407614302-e67fa0e53df9?w=500&h=500&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=500&h=500&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&h=500&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1585238341710-4dd0e06e5203?w=500&h=500&fit=crop',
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
    image: 'https://images.unsplash.com/photo-1589985643862-36f43b06d2d3?w=500&h=500&fit=crop',
    description: 'Premium aged cheddar cheese block',
    inStock: true
  },
]

const initialState = {
  items: mockProducts,
  loading: false,
  error: null,
}

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.items = action.payload
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    }
  }
})

export const { setProducts, setLoading, setError } = productSlice.actions
export default productSlice.reducer
