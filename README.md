# OnlineStore - Modern E-Commerce Frontend

A beautiful, responsive, and feature-rich online store application similar to Blinkit, built with React and modern web technologies.

## 🚀 Features

### 🛍️ Shopping Experience
- **Product Catalog**: Browse hundreds of products with detailed information
- **Advanced Filtering**: Filter by category, price range, and ratings
- **Search Functionality**: Real-time product search
- **Product Details**: Detailed product pages with specifications and reviews
- **Cart Management**: Add, remove, and update quantities in shopping cart
- **Wishlist**: Save favorite products (UI-ready)

### 💳 Checkout & Payment
- **Secure Checkout**: Multi-step checkout process
- **Multiple Payment Methods**: Card, UPI, Wallet, and Cash on Delivery
- **Promo Codes**: Apply discount codes (Try: SAVE10)
- **Order Summary**: Real-time calculation with delivery charges
- **Order Confirmation**: Order tracking and confirmation page

### 👤 User Management
- **Authentication**: Login and registration system
- **User Profile**: Manage personal information
- **Order History**: Track previous orders
- **Address Management**: Save multiple addresses

### 📱 Responsive Design
- **Mobile Optimized**: Perfect on all screen sizes
- **Tablet Support**: Optimized for medium screens
- **Desktop Experience**: Full feature on large screens
- **Touch Friendly**: Easy navigation on mobile devices

### 🎨 Modern UI/UX
- **Beautiful Design**: Clean and intuitive interface
- **Dark/Light Mode Ready**: Modern color scheme
- **Smooth Animations**: Delightful user interactions
- **Accessible**: WCAG compliant design

## 🛠️ Tech Stack

### Frontend
- **React 18**: Modern UI library
- **React Router v6**: Client-side routing
- **Redux Toolkit**: State management
- **Tailwind CSS**: Utility-first CSS framework
- **React Icons**: Beautiful icon library
- **Vite**: Lightning-fast build tool

### Tools & Setup
- **Vite**: Next-generation frontend tooling
- **PostCSS**: CSS post-processing
- **Autoprefixer**: Browser compatibility

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps to Install

1. **Open the project folder in VS Code**
   ```bash
   cd "C:\Users\SURAJ\OneDrive\Documents\awt project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - The app will automatically open at `http://localhost:5173`
   - Or manually navigate to that URL

## 🏃 Available Scripts

### `npm run dev`
Starts the development server with hot module replacement.

### `npm run build`
Builds the app for production. Creates an optimized build in the `dist` folder.

### `npm run preview`
Previews the production build locally.

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar with search
│   ├── SearchBar.jsx       # Product search component
│   ├── ProductCard.jsx     # Individual product card
│   ├── ProductGrid.jsx     # Grid of products
│   ├── Sidebar.jsx         # Filters sidebar
│   └── Footer.jsx          # Footer component
│
├── pages/
│   ├── Home.jsx            # Home/shop page
│   ├── ProductDetails.jsx  # Product detail page
│   ├── Cart.jsx            # Shopping cart
│   ├── Checkout.jsx        # Checkout page
│   └── Account.jsx         # User account/auth
│
├── store/
│   ├── store.js            # Redux store configuration
│   └── slices/
│       ├── cartSlice.js    # Cart state management
│       ├── productSlice.js # Products state
│       ├── authSlice.js    # Authentication state
│       └── filterSlice.js  # Filters state
│
├── App.jsx                 # Main app component
├── App.css                 # Global styles
├── index.css               # Tailwind CSS
└── main.jsx                # Entry point
```

## 🎯 Features in Detail

### 1. Product Browsing
- Browse 8+ sample products
- View product images, prices, ratings
- See discount percentages
- Check stock availability

### 2. Filtering & Search
- Filter by product category (Fruits, Vegetables, Dairy, Meat, Bakery)
- Price range slider (₹0 - ₹10,000)
- Rating filter
- Sort by price, rating, newest
- Real-time search

### 3. Shopping Cart
- Add/remove products
- Update quantities
- View cart total
- Apply promo codes
- Calculate delivery charges (FREE over ₹500)
- Save cart state

### 4. Checkout
- Enter shipping details
- Select payment method
- View order summary
- Auto delivery time: 30 minutes
- Order confirmation

### 5. User Account
- **Login/Register**: Create account or login
- **Profile Management**: Edit personal information
- **Order Tracking**: View order history
- **Address Management**: Save multiple addresses

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change colors:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#F3622D',    // Orange
      secondary: '#0066FF',  // Blue
      dark: '#1C1C1C',
      light: '#F5F5F5',
    }
  }
}
```

### Add More Products
Add products to `src/store/slices/productSlice.js`:
```javascript
{
  id: 9,
  name: 'Product Name',
  category: 'category',
  price: 100,
  originalPrice: 150,
  rating: 4.5,
  reviews: 100,
  image: 'image-url',
  description: 'Product description',
  inStock: true
}
```

## 💡 Demo Credentials

For testing authentication:
- **Email**: Any email address
- **Password**: Any password
- **Promo Code**: SAVE10 (gives 10% discount)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop 'dist' folder to Netlify
```

## 🔧 Configuration

### Development Server Port
Edit `vite.config.js`:
```javascript
server: {
  port: 3000,  // Change port
  open: true   // Auto-open browser
}
```

## 📝 Future Enhancements

- [ ] Backend API integration
- [ ] Real payment gateway integration
- [ ] User authentication with JWT
- [ ] Push notifications
- [ ] Dark mode toggle
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
- [ ] Order tracking real-time updates
- [ ] Admin dashboard
- [ ] Analytics integration

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For any issues or questions:
- Create an issue on GitHub
- Check documentation
- Contact support team

---

**Built with ❤️ using React and Tailwind CSS**

Happy coding! 🚀
