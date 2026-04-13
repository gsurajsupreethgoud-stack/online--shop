import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  searchQuery: '',
  selectedCategory: 'all',
  priceRange: { min: 0, max: 10000 },
  sortBy: 'relevance',
  rating: 0,
}

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload
    },
    setRating: (state, action) => {
      state.rating = action.payload
    },
    resetFilters: (state) => {
      return initialState
    }
  }
})

export const { 
  setSearchQuery, 
  setSelectedCategory, 
  setPriceRange, 
  setSortBy, 
  setRating, 
  resetFilters 
} = filterSlice.actions

export default filterSlice.reducer
