import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FiShoppingCart, FiHeart } from 'react-icons/fi'
import { FiStar } from 'react-icons/fi'
import { addToCart } from '../store/slices/cartSlice'

export default function ProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
  const [imageError, setImageError] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
  
  const placeholderImage = 'https://via.placeholder.com/500x500?text=Image+Not+Available'

  const handleAddToCart = (e) => {
    e.stopPropagation()
    dispatch(addToCart({ ...product, quantity: 1 }))
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 2000)
  }

  const handleWishlist = (e) => {
    e.stopPropagation()
    setIsWishlisted(!isWishlisted)
  }

  const handleCardClick = () => {
    navigate(`/product/${product.id}`)
  }

  return (
    <div
      onClick={handleCardClick}
      className="bg-white rounded-lg shadow hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer h-full flex flex-col border border-gray-100"
    >
        {/* Image Container - Compact */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 h-48 flex-shrink-0">
          <img
            src={imageError ? placeholderImage : product.image}
            alt={product.name}
            onError={() => setImageError(true)}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold shadow">
              -{discount}%
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className="absolute top-2 left-2 bg-white rounded-full p-1.5 hover:bg-gray-100 transition shadow-sm"
          >
            <FiHeart
              size={16}
              className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}
            />
          </button>

          {/* Out of Stock Overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <span className="text-white text-sm font-bold bg-black bg-opacity-60 px-2 py-1 rounded">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Content - Clean Layout */}
        <div className="p-3 flex flex-col flex-1">
          <h3 className="font-medium text-gray-900 text-sm line-clamp-2 mb-1 leading-tight">
            {product.name}
          </h3>

          {/* Rating - Compact */}
          <div className="flex items-center gap-1 mb-2">
            <FiStar size={13} className="fill-yellow-400 text-yellow-400 flex-shrink-0" />
            <span className="text-xs font-medium text-gray-800">{product.rating}</span>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>

          {/* Price - Emphasis */}
          <div className="mb-2 flex items-baseline gap-1">
            <span className="text-base font-bold text-gray-900">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-500 line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          {/* Add to Cart Button - Bottom Aligned */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full py-2 rounded text-sm font-semibold transition-all flex items-center justify-center gap-1 mt-auto ${
              product.inStock
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
          >
            <FiShoppingCart size={14} />
            Add
          </button>

          {/* Notification */}
          {showNotification && (
            <div className="mt-2 text-xs text-green-600 font-medium text-center">
              ✓ Added!
            </div>
          )}
        </div>
      </div>
    )
}
