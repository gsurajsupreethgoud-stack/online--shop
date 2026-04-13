import { useDispatch, useSelector } from 'react-redux'
import { FiX } from 'react-icons/fi'
import {
  setSelectedCategory,
  setPriceRange,
  setSortBy,
  setRating,
  resetFilters
} from '../store/slices/filterSlice'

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
        className={`fixed lg:relative top-0 left-0 w-60 h-screen lg:h-auto bg-white border-r border-gray-200 transform transition-transform lg:transform-none z-50 overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-3 flex items-center justify-between lg:hidden border-b border-gray-200 sticky top-0 bg-white">
          <h3 className="font-bold text-gray-900">Filters</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <FiX size={20} />
          </button>
        </div>

        <div className="p-3 space-y-4">
          {/* Sort */}
          <div className="pb-3 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900 text-sm mb-2">Sort By</h4>
            <div className="space-y-1.5">
              {['relevance', 'price-low', 'price-high', 'rating', 'newest'].map(
                option => (
                  <label key={option} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1.5 rounded text-sm">
                    <input
                      type="radio"
                      name="sort"
                      value={option}
                      checked={filters.sortBy === option}
                      onChange={(e) => dispatch(setSortBy(e.target.value))}
                      className="w-3.5 h-3.5"
                    />
                    <span className="text-gray-700 capitalize">
                      {option.replace('-', ' ')}
                    </span>
                  </label>
                )
              )}
            </div>
          </div>

          {/* Category */}
          <div className="pb-3 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900 text-sm mb-2">Category</h4>
            <div className="space-y-1.5">
              {categories.map(category => (
                <label
                  key={category}
                  className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1.5 rounded text-sm"
                >
                  <input
                    type="radio"
                    name="category"
                    value={category}
                    checked={filters.selectedCategory === category}
                    onChange={(e) => dispatch(setSelectedCategory(e.target.value))}
                    className="w-3.5 h-3.5"
                  />
                  <span className="text-gray-700 capitalize">
                    {category}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="pb-3 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900 text-sm mb-3">Price Range</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs text-gray-600">Min</label>
                  <span className="text-xs font-semibold text-gray-900">₹{filters.priceRange.min}</span>
                </div>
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
                  className="w-full h-1.5 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs text-gray-600">Max</label>
                  <span className="text-xs font-semibold text-gray-900">₹{filters.priceRange.max}</span>
                </div>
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
                  className="w-full h-1.5 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Rating Filter */}
          <div className="pb-3 border-b border-gray-200">
            <h4 className="font-semibold text-gray-900 text-sm mb-2">Rating</h4>
            <div className="space-y-1.5">
              {[5, 4, 3, 2, 1].map(rating => (
                <label key={rating} className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1.5 rounded text-sm">
                  <input
                    type="radio"
                    name="rating"
                    value={rating}
                    checked={filters.rating === rating}
                    onChange={(e) => dispatch(setRating(parseInt(e.target.value)))}
                    className="w-3.5 h-3.5"
                  />
                  <span className="text-gray-700">
                    {rating === 5 ? `${rating}★` : `${rating}★ & above`}
                  </span>
                </label>
              ))}
              <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1.5 rounded text-sm">
                <input
                  type="radio"
                  name="rating"
                  value="0"
                  checked={filters.rating === 0}
                  onChange={(e) => dispatch(setRating(0))}
                  className="w-3.5 h-3.5"
                />
                <span className="text-gray-700">All Ratings</span>
              </label>
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={handleReset}
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded transition"
          >
            Reset All Filters
          </button>
        </div>
      </div>
    </>
  )
}
