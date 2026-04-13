import { Link } from 'react-router-dom'
import { useState } from 'react'
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi'

export default function Footer() {
  const [paymentErrors, setPaymentErrors] = useState({})
  
  const handlePaymentImageError = (cardType) => {
    setPaymentErrors(prev => ({ ...prev, [cardType]: true }))
  }

  const paymentMethods = [
    {
      type: 'visa',
      url: 'https://cdn-icons-png.flaticon.com/512/2967/2967042.png',
      alt: 'Visa'
    },
    {
      type: 'mastercard',
      url: 'https://cdn-icons-png.flaticon.com/512/349/349221.png',
      alt: 'Mastercard'
    },
    {
      type: 'paypal',
      url: 'https://cdn-icons-png.flaticon.com/512/147/147141.png',
      alt: 'PayPal'
    }
  ]

  return (
    <footer className="bg-dark text-white mt-16">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-secondary to-blue-600 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h3>
              <p className="text-blue-100">Get updates on latest deals and new products!</p>
            </div>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-dark outline-none"
              />
              <button className="px-6 py-3 bg-primary hover:opacity-90 rounded-lg font-semibold transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-5 gap-8 mb-8">
          {/* About */}
          <div>
            <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded text-dark flex items-center justify-center text-sm font-bold">
                🛒
              </div>
              OnlineStore
            </h4>
            <p className="text-gray-400 text-sm mb-4">
              Your trusted online shopping destination for groceries and essentials.
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-gray-400 hover:text-primary transition">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition">
                <FiLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-primary transition text-sm">Home</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-primary transition text-sm">About Us</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-primary transition text-sm">Shop</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-primary transition text-sm">Blog</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><Link to="#" className="text-gray-400 hover:text-primary transition text-sm">Help Center</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-primary transition text-sm">Contact Us</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-primary transition text-sm">Track Order</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-primary transition text-sm">Returns</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-bold mb-4">Policies</h4>
            <ul className="space-y-2">
              <li><Link to="#" className="text-gray-400 hover:text-primary transition text-sm">Privacy Policy</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-primary transition text-sm">Terms & Conditions</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-primary transition text-sm">Shipping Policy</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-primary transition text-sm">Cookie Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <FiPhone className="mt-1 text-primary flex-shrink-0" size={16} />
                <div>
                  <p className="text-gray-400 text-sm">support@onlinestore.com</p>
                  <p className="text-gray-400 text-sm">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <FiMail className="mt-1 text-primary flex-shrink-0" size={16} />
                <p className="text-gray-400 text-sm">Available 24/7</p>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 OnlineStore. All rights reserved.
          </p>
          <div className="flex gap-6">
            {paymentMethods.map((method) => (
              <img
                key={method.type}
                src={paymentErrors[method.type] ? 'https://via.placeholder.com/50x30?text=' + method.alt : method.url}
                alt={method.alt}
                onError={() => handlePaymentImageError(method.type)}
                crossOrigin="anonymous"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-6 opacity-70 hover:opacity-100 transition"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
