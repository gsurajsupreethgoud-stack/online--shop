import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { FiSearch } from 'react-icons/fi'
import { setSearchQuery } from '../store/slices/filterSlice'

export default function SearchBar() {
  const [search, setSearch] = useState('')
  const dispatch = useDispatch()

  const handleSearch = (e) => {
    e.preventDefault()
    dispatch(setSearchQuery(search))
  }

  return (
    <form onSubmit={handleSearch} className="relative">
      <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-secondary">
        <FiSearch className="text-gray-500 mr-2" size={20} />
        <input
          type="text"
          placeholder="Search for products, brands and more..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm"
        />
        <button
          type="submit"
          className="ml-2 px-4 py-1 bg-secondary text-white rounded-full text-sm font-medium hover:opacity-90 transition"
        >
          Search
        </button>
      </div>
    </form>
  )
}
