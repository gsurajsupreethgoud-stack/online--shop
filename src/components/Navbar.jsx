import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { FiShoppingCart, FiMenu, FiX, FiUser, FiLogOut } from 'react-icons/fi'
import { GrDeliver } from 'react-icons/gr'
import SearchBar from './SearchBar'
import { logout } from '../store/slices/authSlice'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const cart = useSelector(state => state.cart)
  const auth = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-light border-b border-gray-100">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 px-4 py-2 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-blue-700">
            <GrDeliver size={16} />
            <span>Superfast Delivery • Limited Time Offers</span>
          </div>
          <div className="flex gap-4">
            <Link to="#" className="text-blue-700 hover:text-blue-900">Help</Link>
            <Link to="#" className="text-blue-700 hover:text-blue-900">Blog</Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="px-4 py-3 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-orange-400 rounded-lg flex items-center justify-center text-white text-xl">
              🛒
            </div>
            <span className="hidden sm:inline">OnlineStore</span>
          </Link>

          {/* Menu Toggle */}
          <button
            className="sm:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          {/* Right Actions */}
          <div className="hidden sm:flex items-center gap-4">
            <Link
              to="/account"
              className="flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-gray-100 transition relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <FiUser size={20} />
              <span className="text-sm hidden md:inline">{auth.isLoggedIn ? auth.user?.name : 'Account'}</span>
              
              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border border-gray-200">
                  {auth.isLoggedIn ? (
                    <>
                      <Link to="/account" className="block px-4 py-2 hover:bg-gray-100">My Account</Link>
                      <Link to="/account" className="block px-4 py-2 hover:bg-gray-100">Orders</Link>
                      <Link to="/account" className="block px-4 py-2 hover:bg-gray-100">Wishlist</Link>
                      <hr className="my-2" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-red-600"
                      >
                        <FiLogOut size={16} /> Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/account" className="block px-4 py-2 hover:bg-gray-100">Login</Link>
                      <Link to="/account" className="block px-4 py-2 hover:bg-gray-100">Register</Link>
                    </>
                  )}
                </div>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              <FiShoppingCart size={20} />
              {cart.quantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.quantity}
                </span>
              )}
              <span className="text-sm hidden md:inline">Cart</span>
            </Link>
          </div>
        </div>

        {/* Search Bar */}
        <SearchBar />
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden bg-gray-50 border-t border-gray-200 px-4 py-4">
          <div className="space-y-2">
            <Link to="/account" className="block px-4 py-2 rounded-lg hover:bg-gray-200">
              Account
            </Link>
            <Link to="/cart" className="block px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center gap-2">
              <FiShoppingCart size={20} />
              Cart ({cart.quantity})
            </Link>
            {auth.isLoggedIn && (
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center gap-2 text-red-600"
              >
                <FiLogOut size={20} /> Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
