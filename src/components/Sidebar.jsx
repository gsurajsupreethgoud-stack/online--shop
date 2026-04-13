import { useDispatch, useSelector } from 'react-redux'
import { FiChevronDown, FiX } from 'react-icons/fi'
import {
  setSelectedCategory,
  setPriceRange,
  setSortBy,
  setRating,
  resetFilters
} from '../store/slices/filterSlice'
import { useState } from 'react'

const categories = [
  'all',
  'fruits',
  'vegetables',
  'dairy',
  'meat',
  'bakery'
]

export default function Sidebar({ isOpen, onClose }) {
  const dispatch = useDispatch()
  const filters = useSelector(state => state.filters)
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    rating: true,
    sort: true
  })

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleReset = () => {
    dispatch(resetFilters())
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:relative top-0 left-0 w-64 h-screen lg:h-auto bg-slate-50 border-r border-gray-200 transform transition-transform lg:transform-none z-50 overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 flex items-center justify-between lg:hidden border-b">
          <h3 className="font-bold text-lg">Filters</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <FiX size={24} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Sort */}
          <div className="border-b pb-4">
            <button
              onClick={() => toggleSection('sort')}
              className="w-full flex items-center justify-between font-semibold text-gray-800 mb-3 hover:text-primary"
            >
              Sort By
              <FiChevronDown
                className={`transition-transform ${
                  expandedSections.sort ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSections.sort && (
              <div className="space-y-2">
                {['relevance', 'price-low', 'price-high', 'rating', 'newest'].map(
                  option => (
                    <label key={option} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="sort"
                        value={option}
                        checked={filters.sortBy === option}
                        onChange={(e) => dispatch(setSortBy(e.target.value))}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-gray-700 capitalize">
                        {option.replace('-', ' ')}
                      </span>
                    </label>
                  )
                )}
              </div>
            )}
          </div>

          {/* Category */}
          <div className="border-b pb-4">
            <button
              onClick={() => toggleSection('category')}
              className="w-full flex items-center justify-between font-semibold text-gray-800 mb-3 hover:text-primary"
            >
              Category
              <FiChevronDown
                className={`transition-transform ${
                  expandedSections.category ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSections.category && (
              <div className="space-y-2">
                {categories.map(category => (
                  <label
                    key={category}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="category"
                      value={category}
                      checked={filters.selectedCategory === category}
                      onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-gray-700 capitalize">
                      {category}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Price Range */}
          <div className="border-b pb-4">
            <button
              onClick={() => toggleSection('price')}
              className="w-full flex items-center justify-between font-semibold text-gray-800 mb-3 hover:text-primary"
            >
              Price
              <FiChevronDown
                className={`transition-transform ${
                  expandedSections.price ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSections.price && (
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-600">Min: ₹{filters.priceRange.min}</label>
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    value={filters.priceRange.min}
                    onChange={(e) =>
                      dispatch(
                        setPriceRange({
                          ...filters.priceRange,
                          min: parseInt(e.target.value)
                        })
                      )
                    }
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Max: ₹{filters.priceRange.max}</label>
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    value={filters.priceRange.max}
                    onChange={(e) =>
                      dispatch(
                        setPriceRange({
                          ...filters.priceRange,
                          max: parseInt(e.target.value)
                        })
                      )
                    }
                    className="w-full"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Rating Filter */}
          <div className="border-b pb-4">
            <button
              onClick={() => toggleSection('rating')}
              className="w-full flex items-center justify-between font-semibold text-gray-800 mb-3 hover:text-primary"
            >
              Rating
              <FiChevronDown
                className={`transition-transform ${
                  expandedSections.rating ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSections.rating && (
              <div className="space-y-2">
                {[4, 3, 2, 1].map(rating => (
                  <label key={rating} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="rating"
                      value={rating}
                      checked={filters.rating === rating}
                      onChange={(e) => dispatch(setRating(parseInt(e.target.value)))}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-gray-700">
                      {rating}★ & above
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Reset Button */}
          <button
            onClick={handleReset}
            className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium rounded-lg transition"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </>
  )
}
