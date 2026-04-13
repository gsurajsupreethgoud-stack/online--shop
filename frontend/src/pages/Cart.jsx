import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { FiTrash2, FiMinus, FiPlus, FiArrowLeft } from 'react-icons/fi'
import { removeFromCart, updateQuantity } from '../store/slices/cartSlice'

export default function Cart() {
  const cart = useSelector(state => state.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [promoCode, setPromoCode] = useState('')
  const [imageErrors, setImageErrors] = useState({})
  
  const placeholderImage = 'https://via.placeholder.com/500x500?text=Image+Not+Available'

  const handleImageError = (itemId) => {
    setImageErrors(prev => ({ ...prev, [itemId]: true }))
  }

  const deliveryCharge = cart.total > 500 ? 0 : 50
  const discount = promoCode === 'SAVE10' ? Math.round(cart.total * 0.1) : 0
  const finalTotal = cart.total + deliveryCharge - discount

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some items to get started!</p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white rounded-lg hover:opacity-90 transition"
            >
              <FiArrowLeft size={20} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-primary font-semibold mb-6 hover:gap-3 transition-all"
        >
          <FiArrowLeft size={20} />
          Continue Shopping
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-light overflow-hidden">
              {cart.items.map((item, index) => (
                <div
                  key={item.id}
                  className={`p-6 flex gap-4 ${index !== 0 ? 'border-t border-gray-200' : ''}`}
                >
                  {/* Product Image */}
                  <img
                    src={imageErrors[item.id] ? placeholderImage : item.image}
                    alt={item.name}
                    onError={() => handleImageError(item.id)}
                    crossOrigin="anonymous"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-2">{item.name}</h3>
                    <p className="text-sm text-gray-600 capitalize mb-3">{item.category}</p>
                    <p className="text-lg font-bold text-gray-900">₹{item.price}</p>
                  </div>

                  {/* Quantity & Actions */}
                  <div className="flex flex-col items-end justify-between">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                        className="p-1 hover:bg-gray-100 transition"
                      >
                        <FiMinus size={16} />
                      </button>
                      <span className="px-3 py-1 font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                        className="p-1 hover:bg-gray-100 transition"
                      >
                        <FiPlus size={16} />
                      </button>
                    </div>

                    {/* Price & Delete */}
                    <div className="text-right mt-3">
                      <p className="font-bold text-gray-900 mb-2">
                        ₹{item.price * item.quantity}
                      </p>
                      <button
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="text-red-600 hover:text-red-800 font-semibold flex items-center gap-1"
                      >
                        <FiTrash2 size={16} />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            {/* Summary Card */}
            <div className="bg-white rounded-xl shadow-light p-6 mb-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h3>

              {/* Subtotal */}
              <div className="flex justify-between text-gray-700 mb-3 pb-3 border-b">
                <span>Subtotal</span>
                <span>₹{cart.total}</span>
              </div>

              {/* Delivery Charge */}
              <div className="flex justify-between text-gray-700 mb-3 pb-3 border-b">
                <span>Delivery Charge</span>
                <span className={deliveryCharge === 0 ? 'text-green-600 font-semibold' : ''}>
                  {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                </span>
              </div>

              {/* Discount */}
              {discount > 0 && (
                <div className="flex justify-between text-green-600 mb-3 pb-3 border-b font-semibold">
                  <span>Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}

              {/* Total */}
              <div className="flex justify-between text-xl font-bold text-gray-900 mb-4 pt-3">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>

              {/* Checkout Button */}
              <Link
                to="/checkout"
                className="w-full block text-center py-3 bg-secondary text-white rounded-lg font-bold hover:opacity-90 transition"
              >
                Proceed to Checkout
              </Link>
            </div>

            {/* Promo Code */}
            <div className="bg-white rounded-xl shadow-light p-6">
              <h4 className="font-bold text-gray-800 mb-3">Promo Code</h4>
              <input
                type="text"
                placeholder="Enter code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 outline-none focus:ring-2 focus:ring-secondary"
              />
              <button className="w-full py-2 bg-primary text-white rounded-lg font-semibold hover:opacity-90 transition">
                Apply Code
              </button>
              {promoCode === 'SAVE10' && (
                <p className="text-green-600 text-sm mt-2 font-semibold">
                  ✓ Code applied! Save 10%
                </p>
              )}
              <p className="text-gray-600 text-xs mt-3">Try: SAVE10</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
