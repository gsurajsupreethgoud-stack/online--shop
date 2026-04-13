import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiLogOut, FiUser, FiMail, FiPhone, FiMapPin, FiEdit2 } from 'react-icons/fi'
import { login, logout } from '../store/slices/authSlice'

export default function Account() {
  const dispatch = useDispatch()
  const auth = useSelector(state => state.auth)
  const [activeTab, setActiveTab] = useState('login')
  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [editMode, setEditMode] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    if (loginData.email && loginData.password) {
      dispatch(login({
        name: loginData.email.split('@')[0],
        email: loginData.email,
        phone: '+91-9999999999',
        address: '123 Main St'
      }))
      setLoginData({ email: '', password: '' })
    }
  }

  const handleRegister = (e) => {
    e.preventDefault()
    if (registerData.password === registerData.confirmPassword) {
      dispatch(login({
        name: registerData.firstName,
        email: registerData.email,
        phone: '+91-9999999999',
        address: ''
      }))
      setRegisterData({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: ''
      })
    }
  }

  const handleLogout = () => {
    dispatch(logout())
  }

  if (auth.isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Profile Card */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-xl shadow-light p-6 text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-primary to-orange-400 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl">
                  {auth.user?.name?.[0]?.toUpperCase()}
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  {auth.user?.name}
                </h2>
                <p className="text-gray-600 mb-4">{auth.user?.email}</p>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-semibold"
                >
                  <FiLogOut size={18} />
                  Logout
                </button>
              </div>

              {/* Quick Menu */}
              <div className="bg-white rounded-xl shadow-light p-4">
                <nav className="space-y-2">
                  <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 font-medium transition">
                    My Orders
                  </button>
                  <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 font-medium transition">
                    Saved Addresses
                  </button>
                  <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 font-medium transition">
                    Payment Methods
                  </button>
                  <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 font-medium transition">
                    Wishlist
                  </button>
                </nav>
              </div>
            </div>

            {/* Profile Details */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-xl shadow-light p-6">
                <div className="flex items-center justify-between mb-6 pb-4 border-b">
                  <h3 className="text-2xl font-bold text-gray-800">Account Details</h3>
                  <button
                    onClick={() => setEditMode(!editMode)}
                    className="flex items-center gap-2 text-primary hover:opacity-80 transition font-semibold"
                  >
                    <FiEdit2 size={18} />
                    {editMode ? 'Cancel' : 'Edit'}
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-600 mb-2">
                      <FiUser size={18} className="text-primary" />
                      Full Name
                    </label>
                    {editMode ? (
                      <input
                        type="text"
                        defaultValue={auth.user?.name}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                      />
                    ) : (
                      <p className="text-gray-800 font-semibold">{auth.user?.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-600 mb-2">
                      <FiMail size={18} className="text-primary" />
                      Email Address
                    </label>
                    {editMode ? (
                      <input
                        type="email"
                        defaultValue={auth.user?.email}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                      />
                    ) : (
                      <p className="text-gray-800 font-semibold">{auth.user?.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-600 mb-2">
                      <FiPhone size={18} className="text-primary" />
                      Phone Number
                    </label>
                    {editMode ? (
                      <input
                        type="tel"
                        defaultValue={auth.user?.phone}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                      />
                    ) : (
                      <p className="text-gray-800 font-semibold">{auth.user?.phone}</p>
                    )}
                  </div>

                  {/* Address */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-600 mb-2">
                      <FiMapPin size={18} className="text-primary" />
                      Address
                    </label>
                    {editMode ? (
                      <textarea
                        defaultValue={auth.user?.address}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                        rows="3"
                      />
                    ) : (
                      <p className="text-gray-800 font-semibold">
                        {auth.user?.address || 'Not added yet'}
                      </p>
                    )}
                  </div>

                  {/* Save Button */}
                  {editMode && (
                    <button className="w-full px-6 py-3 bg-secondary text-white rounded-lg font-bold hover:opacity-90 transition">
                      Save Changes
                    </button>
                  )}
                </div>
              </div>

              {/* Orders Section */}
              <div className="bg-white rounded-xl shadow-light p-6 mt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Orders</h3>
                <div className="text-center py-8 text-gray-600">
                  <p className="text-lg mb-2">📦</p>
                  <p>No orders yet</p>
                  <p className="text-sm">Start shopping to place your first order!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Login/Register Form
  return (
    <div className="min-h-screen bg-gradient-to-r from-primary via-orange-400 to-primary py-8 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-xl shadow-light p-8">
          {/* Tabs */}
          <div className="flex items-center mb-6 border-b gap-4">
            <button
              onClick={() => setActiveTab('login')}
              className={`py-3 font-bold transition ${
                activeTab === 'login'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`py-3 font-bold transition ${
                activeTab === 'register'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600'
              }`}
            >
              Register
            </button>
          </div>

          {/* Login Form */}
          {activeTab === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-secondary text-white rounded-lg font-bold hover:opacity-90 transition mt-2"
              >
                Login
              </button>

              <p className="text-center text-sm text-gray-600">
                Demo: Use any email and password
              </p>
            </form>
          )}

          {/* Register Form */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={registerData.firstName}
                  onChange={(e) => setRegisterData({ ...registerData, firstName: e.target.value })}
                  className="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-secondary text-sm"
                  placeholder="First Name"
                  required
                />
                <input
                  type="text"
                  value={registerData.lastName}
                  onChange={(e) => setRegisterData({ ...registerData, lastName: e.target.value })}
                  className="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-secondary text-sm"
                  placeholder="Last Name"
                />
              </div>

              <input
                type="email"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                placeholder="Email Address"
                required
              />

              <input
                type="password"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                placeholder="Password"
                required
              />

              <input
                type="password"
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                placeholder="Confirm Password"
                required
              />

              <button
                type="submit"
                className="w-full py-2 bg-secondary text-white rounded-lg font-bold hover:opacity-90 transition mt-2"
              >
                Register
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
