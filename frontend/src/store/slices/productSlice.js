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
    image: 'https://images.pexels.com/photos/2487443/pexels-photo-2487443.jpeg?cs=srgb&dl=red-apples-2487443.jpg&fm=jpg',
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
    image: 'https://mea.arla.com/498b30/globalassets/arla-organic-milk/general/arla_organic-split_deck-organic_milk.jpg?preset=half-desktop',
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
    image: 'https://tse1.explicit.bing.net/th/id/OIP.gidCRQihukgQBQ4S2-xovgHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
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
    image: 'https://images.pexels.com/photos/1391487/pexels-photo-1391487.jpeg?w=500&h=500&fit=crop',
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
    image: 'https://tse1.explicit.bing.net/th/id/OIP.rKA9o1OB8ncZ54pEFXBLOgHaE7?rs=1&pid=ImgDetMain&o=7&rm=3',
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
    image: 'https://tse3.mm.bing.net/th/id/OIP.h8ISIodUaQRtSBU06KkvPwHaGr?rs=1&pid=ImgDetMain&o=7&rm=3',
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
    image: 'https://th.bing.com/th/id/OIP.hWDse0mQSoVbyIMraE6vWwHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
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
    image: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?w=500&h=500&fit=crop',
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
