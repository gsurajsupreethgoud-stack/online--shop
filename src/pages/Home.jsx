import { useState, useMemo } from 'react'
import { useSelector } from 'react-redux'
import { FiFilter, FiChevronRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import ProductGrid from '../components/ProductGrid'

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const products = useSelector(state => state.products.items)
  const filters = useSelector(state => state.filters)

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products]

    // Category filter
    if (filters.selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === filters.selectedCategory)
    }

    // Search filter
    if (filters.searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(filters.searchQuery.toLowerCase())
      )
    }

    // Price filter
    filtered = filtered.filter(
      p => p.price >= filters.priceRange.min && p.price <= filters.priceRange.max
    )

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(p => p.rating >= filters.rating)
    }

    // Sort
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        filtered.sort((a, b) => b.id - a.id)
        break
      default:
        break
    }

    return filtered
  }, [products, filters])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-primary via-orange-400 to-primary h-40 sm:h-56 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-white px-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-center mb-2">
            Shop Everything, Delivered to Your Door
          </h1>
          <p className="text-sm sm:text-base text-orange-100 text-center">
            Fresh groceries and essentials at unbeatable prices, delivered in minutes
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              Products
            </h2>
            <span className="text-sm text-gray-600 bg-gray-200 px-3 py-1 rounded-full">
              {filteredProducts.length} items
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-light hover:shadow-medium transition"
          >
            <FiFilter size={20} />
            <span>Filters</span>
          </button>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="hidden lg:block w-64">
            <Sidebar isOpen={true} onClose={() => {}} />
          </div>

          {/* Mobile Sidebar */}
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          {/* Main Content */}
          <div className="flex-1">
            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-secondary to-blue-600 mt-16 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Don't Miss Out on Amazing Deals!
          </h3>
          <p className="text-blue-100 mb-6 text-sm sm:text-base">
            Get exclusive discounts and offers. Sign up today!
          </p>
          <Link
            to="/account"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:opacity-90 text-white rounded-lg font-semibold transition"
          >
            Create Account
            <FiChevronRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  )
}
