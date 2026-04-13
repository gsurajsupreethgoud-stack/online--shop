import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { FiPlus, FiMinus, FiHeart, FiArrowLeft, FiStar, FiTruck, FiShield } from 'react-icons/fi'
import { addToCart } from '../store/slices/cartSlice'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const products = useSelector(state => state.products.items)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
  const [imageErrors, setImageErrors] = useState({})
  
  const placeholderImage = 'https://via.placeholder.com/500x500?text=Image+Not+Available'

  const handleImageError = (imageId) => {
    setImageErrors(prev => ({ ...prev, [imageId]: true }))
  }

  const product = products.find(p => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:opacity-90"
          >
            Back to Shop
          </button>
        </div>
      </div>
    )
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }))
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 2000)
  }

  const handleQuantityChange = (value) => {
    if (value > 0) setQuantity(value)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-primary font-semibold mb-6 hover:gap-3 transition-all"
        >
          <FiArrowLeft size={20} />
          Back to Products
        </button>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="bg-white rounded-xl shadow-light p-6 flex items-center justify-center h-96">
            <div className="relative w-full h-full flex items-center justify-center group">
              <img
                src={imageErrors[`product-${product.id}`] ? placeholderImage : product.image}
                alt={product.name}
                onError={() => handleImageError(`product-${product.id}`)}
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
              {discount > 0 && (
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-lg font-bold">
                  {discount}% OFF
                </div>
              )}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="absolute top-4 left-4 bg-white rounded-full p-3 hover:bg-gray-100 transition shadow-light"
              >
                <FiHeart
                  size={24}
                  className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}
                />
              </button>
            </div>
          </div>

          {/* Product Details */}
          <div className="bg-white rounded-xl shadow-light p-6">
            {/* Category & Name */}
            <div className="mb-4">
              <span className="text-sm text-primary font-semibold capitalize">
                {product.category}
              </span>
              <h1 className="text-3xl font-bold text-gray-800 mt-2">{product.name}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4 pb-4 border-b">
              <div className="flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full">
                <FiStar size={16} className="fill-green-500" />
                <span className="font-bold">{product.rating}</span>
              </div>
              <span className="text-gray-600 text-sm">
                {product.reviews} customer reviews
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl font-bold text-gray-900">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>
              <div className="text-sm text-green-600 font-semibold">
                {discount > 0 ? `You save ₹${product.originalPrice - product.price}` : ''}
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-6">{product.description}</p>

            {/* Features */}
            <div className="space-y-3 mb-6 pb-6 border-b">
              <div className="flex items-center gap-3">
                <FiTruck className="text-primary" size={20} />
                <span className="text-gray-700">Free delivery on orders above ₹200</span>
              </div>
              <div className="flex items-center gap-3">
                <FiShield className="text-primary" size={20} />
                <span className="text-gray-700">100% authentic products guaranteed</span>
              </div>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              <span className={`text-sm font-semibold ${
                product.inStock ? 'text-green-600' : 'text-red-600'
              }`}>
                {product.inStock ? '✓ In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="text-sm font-semibold text-gray-800 block mb-2">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    className="p-2 hover:bg-gray-100 transition"
                  >
                    <FiMinus size={18} />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                    className="w-16 text-center border-l border-r outline-none"
                  />
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    className="p-2 hover:bg-gray-100 transition"
                  >
                    <FiPlus size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`w-full py-3 rounded-lg font-bold text-lg transition-all ${
                product.inStock
                  ? 'bg-secondary text-white hover:opacity-90'
                  : 'bg-gray-300 text-gray-600 cursor-not-allowed'
              }`}
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>

            {/* Notification */}
            {showNotification && (
              <div className="mt-4 p-3 bg-green-100 text-green-700 rounded-lg text-center font-semibold">
                ✓ Added {quantity} item(s) to cart!
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Similar Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {products
              .filter(p => p.category === product.category && p.id !== product.id)
              .slice(0, 4)
              .map(relatedProduct => (
                <div
                  key={relatedProduct.id}
                  onClick={() => navigate(`/product/${relatedProduct.id}`)}
                  className="bg-white rounded-lg shadow-light p-4 cursor-pointer hover:shadow-medium transition"
                >
                  <img
                    src={imageErrors[`related-${relatedProduct.id}`] ? placeholderImage : relatedProduct.image}
                    alt={relatedProduct.name}
                    onError={() => handleImageError(`related-${relatedProduct.id}`)}
                    crossOrigin="anonymous"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-40 object-cover rounded mb-3"
                  />
                  <h3 className="font-semibold text-gray-800 truncate mb-2">
                    {relatedProduct.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold">₹{relatedProduct.price}</span>
                    <span className="text-sm text-gray-500 line-through">
                      ₹{relatedProduct.originalPrice}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
