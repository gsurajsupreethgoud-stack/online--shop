import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiLogOut, FiUser, FiMail, FiPhone, FiMapPin, FiEdit2 } from 'react-icons/fi'
import { login, logout } from '../store/slices/authSlice'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api/auth'

export default function Account() {
  const dispatch = useDispatch()
  const auth = useSelector(state => state.auth)
  const [activeTab, setActiveTab] = useState('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  
  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [editMode, setEditMode] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      const response = await axios.post(`${API_URL}/login`, {
        email: loginData.email,
        password: loginData.password
      })

      if (response.data.success) {
        dispatch(login({
          name: response.data.data.name,
          email: response.data.data.email,
          phone: response.data.data.phone,
          address: '',
          token: response.data.token
        }))
        setSuccess('Login successful!')
        setLoginData({ email: '', password: '' })
        setTimeout(() => setSuccess(''), 3000)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    try {
      const response = await axios.post(`${API_URL}/register`, {
        firstName: registerData.firstName,
        lastName: registerData.lastName,
        email: registerData.email,
        password: registerData.password,
        confirmPassword: registerData.confirmPassword
      })

      if (response.data.success) {
        dispatch(login({
          name: response.data.data.name,
          email: response.data.data.email,
          phone: response.data.data.phone,
          address: '',
          token: response.data.token
        }))
        setSuccess('Registration successful!')
        setRegisterData({
          firstName: '',
          lastName: '',
          email: '',
          password: '',
          confirmPassword: ''
        })
        setTimeout(() => setSuccess(''), 3000)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    dispatch(logout())
    setError('')
    setSuccess('')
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
              onClick={() => { setActiveTab('login'); setError(''); setSuccess(''); }}
              className={`py-3 font-bold transition ${
                activeTab === 'login'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => { setActiveTab('register'); setError(''); setSuccess(''); }}
              className={`py-3 font-bold transition ${
                activeTab === 'register'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-600'
              }`}
            >
              Register
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
              ❌ {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
              ✅ {success}
            </div>
          )}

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
                disabled={loading}
                className="w-full px-6 py-3 bg-primary text-white rounded-lg font-bold hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>

              <p className="text-center text-sm text-gray-600">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => { setActiveTab('register'); setError(''); setSuccess(''); }}
                  className="text-primary font-bold hover:opacity-80"
                >
                  Register here
                </button>
              </p>
            </form>
          )}

          {/* Register Form */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={registerData.firstName}
                    onChange={(e) => setRegisterData({ ...registerData, firstName: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                    placeholder="First name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={registerData.lastName}
                    onChange={(e) => setRegisterData({ ...registerData, lastName: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                    placeholder="Last name"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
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
                  value={registerData.password}
                  onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                  placeholder="Create a password (min 6 chars)"
                  minLength="6"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={registerData.confirmPassword}
                  onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-secondary"
                  placeholder="Confirm your password"
                  minLength="6"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-primary text-white rounded-lg font-bold hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? 'Registering...' : 'Register'}
              </button>

              <p className="text-center text-sm text-gray-600">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => { setActiveTab('login'); setError(''); setSuccess(''); }}
                  className="text-primary font-bold hover:opacity-80"
                >
                  Login here
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
