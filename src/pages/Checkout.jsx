import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { FiArrowLeft, FiCheck } from 'react-icons/fi'
import { clearCart } from '../store/slices/cartSlice'

export default function Checkout() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const cart = useSelector(state => state.cart)
  const [isOrderPlaced, setIsOrderPlaced] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'card'
  })

  if (cart.items.length === 0 && !isOrderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white rounded-lg hover:opacity-90 transition mt-4"
            >
              <FiArrowLeft size={20} />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (isOrderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-light p-12 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FiCheck size={32} className="text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h1>
            <p className="text-gray-600 mb-2">Thank you for your purchase</p>
            <p className="text-2xl font-bold text-primary mb-6">Order ID: #ORD{Math.floor(Math.random() * 100000)}</p>
            
            <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
              <h3 className="font-bold text-gray-800 mb-3">Delivery Details:</h3>
              <p className="text-gray-700">
                {formData.firstName} {formData.lastName}<br />
                {formData.address}<br />
                {formData.city} - {formData.postalCode}
              </p>
              <p className="text-gray-700 mt-3">
                Estimated Delivery: <span className="font-bold">30 minutes</span>
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800 font-semibold">
                You'll receive SMS and email updates about your order
              </p>
            </div>

            <button
              onClick={() => {
                dispatch(clearCart())
                navigate('/')
              }}
              className="px-8 py-3 bg-secondary text-white rounded-lg font-bold hover:opacity-90 transition"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    )
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    // Validate form
    if (!formData.firstName || !formData.email || !formData.address || !formData.city) {
      alert('Please fill in all required fields')
      return
    }
    setIsOrderPlaced(true)
  }

  const deliveryCharge = cart.total > 500 ? 0 : 50
  const finalTotal = cart.total + deliveryCharge

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/cart')}
          className="flex items-center gap-2 text-primary font-semibold mb-6 hover:gap-3 transition-all"
        >
          <FiArrowLeft size={20} />
          Back to Cart
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              {/* Shipping Address */}
              <div className="bg-white rounded-xl shadow-light p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Shipping Address</h2>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name *"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>

                <textarea
                  name="address"
                  placeholder="Street Address *"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary mb-4"
                  rows="3"
                  required
                />

                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="city"
                    placeholder="City *"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                    required
                  />
                  <input
                    type="text"
                    name="postalCode"
                    placeholder="Postal Code"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-xl shadow-light p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Payment Method</h2>

                <div className="space-y-3">
                  {[
                    { value: 'card', label: 'Credit/Debit Card', icon: '💳' },
                    { value: 'upi', label: 'UPI', icon: '📱' },
                    { value: 'wallet', label: 'Digital Wallet', icon: '💰' },
                    { value: 'cod', label: 'Cash on Delivery', icon: '🚚' }
                  ].map(method => (
                    <label key={method.value} className="flex items-center p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.value}
                        checked={formData.paymentMethod === method.value}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <span className="ml-3 text-xl">{method.icon}</span>
                      <span className="ml-2 font-semibold text-gray-800">{method.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Terms */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="mt-1 w-4 h-4" />
                  <span className="text-sm text-gray-700">
                    I agree to the terms and conditions and privacy policy
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-secondary text-white rounded-lg font-bold text-lg hover:opacity-90 transition"
              >
                Place Order
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-light p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-800 mb-6">Order Summary</h3>

              {/* Items */}
              <div className="mb-4 pb-4 border-b max-h-64 overflow-y-auto">
                {cart.items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm text-gray-700 mb-2">
                    <span>{item.name} x{item.quantity}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-2 mb-4 pb-4 border-b">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>₹{cart.total}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Delivery Charge</span>
                  <span className={deliveryCharge === 0 ? 'text-green-600 font-semibold' : ''}>
                    {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                  </span>
                </div>
              </div>

              {/* Final Total */}
              <div className="flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span>₹{finalTotal}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
