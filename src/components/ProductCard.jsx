import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FiShoppingCart, FiHeart } from 'react-icons/fi'
import { FiStar } from 'react-icons/fi'
import { addToCart } from '../store/slices/cartSlice'

export default function ProductCard({ product }) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
  const dispatch = useDispatch()

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  const handleAddToCart = (e) => {
    e.preventDefault()
    dispatch(addToCart({ ...product, quantity: 1 }))
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 2000)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    setIsWishlisted(!isWishlisted)
  }

  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-white rounded-xl shadow-light hover:shadow-medium transition-all duration-300 overflow-hidden group cursor-pointer h-full">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gray-100 h-56">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          
          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-3 right-3 bg-primary text-white px-2 py-1 rounded-lg text-xs font-bold">
              {discount}% OFF
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleWishlist}
            className="absolute top-3 left-3 bg-white rounded-full p-2 hover:bg-gray-200 transition"
          >
            <FiHeart
              size={18}
              className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}
            />
          </button>

          {/* Out of Stock Overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-bold">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-800 truncate text-sm mb-2">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex items-center gap-1">
              <FiStar size={14} className="fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-medium">{product.rating}</span>
            </div>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="mb-3">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
              product.inStock
                ? 'bg-secondary text-white hover:opacity-90'
                : 'bg-gray-300 text-gray-600 cursor-not-allowed'
            }`}
          >
            <FiShoppingCart size={16} />
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>

          {/* Notification */}
          {showNotification && (
            <div className="mt-2 text-xs text-green-600 font-medium animate-pulse">
              ✓ Added to cart
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
