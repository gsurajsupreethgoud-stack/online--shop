# Frontend - OnlineStore

Modern, responsive React-based frontend for the OnlineStore e-commerce application.

## 📂 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation with search and user menu
│   │   ├── SearchBar.jsx    # Product search functionality
│   │   ├── ProductCard.jsx  # Individual product card component
│   │   ├── ProductGrid.jsx  # Grid layout for products
│   │   ├── Sidebar.jsx      # Filters sidebar
│   │   └── Footer.jsx       # Footer with links and info
│   │
│   ├── pages/
│   │   ├── Home.jsx         # Home/shop page with products
│   │   ├── ProductDetails.jsx  # Individual product page
│   │   ├── Cart.jsx         # Shopping cart page
│   │   ├── Checkout.jsx     # Checkout & payment page
│   │   └── Account.jsx      # User account & auth page
│   │
│   ├── store/
│   │   ├── store.js         # Redux store configuration
│   │   └── slices/
│   │       ├── cartSlice.js    # Cart state management
│   │       ├── productSlice.js # Products state
│   │       ├── authSlice.js    # Authentication state
│   │       └── filterSlice.js  # Filters state
│   │
│   ├── App.jsx              # Main app component with routes
│   ├── App.css              # Global app styles
│   ├── index.css            # Tailwind CSS imports
│   └── main.jsx             # React DOM entry point
│
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS config
├── postcss.config.js        # PostCSS config
└── .gitignore              # Git ignore rules
```

## 🚀 Quick Start

### Install Dependencies
```bash
cd frontend
npm install
```

### Development Server
```bash
npm run dev
```
Opens at `http://localhost:5173`

### Production Build
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

## 🛠️ Tech Stack

- **React 18**: UI library
- **React Router v6**: Client-side routing
- **Redux Toolkit**: State management
- **Tailwind CSS**: Styling
- **Vite**: Build tool
- **React Icons**: Icons library
- **Axios**: HTTP client (ready to integrate)

## 🎨 Features

✅ Product catalog with filtering  
✅ Shopping cart with Redux state  
✅ Product search & sorting  
✅ Price range filter  
✅ Category filter  
✅ User authentication (login/register)  
✅ Checkout process  
✅ Multiple payment methods  
✅ Promo code support  
✅ Responsive design  
✅ Wishlist ready  

## 📱 API Integration

Frontend is configured to proxy API requests to backend:

```javascript
// vite.config.js
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true
  }
}
```

Make API calls:
```javascript
import axios from 'axios'

// Automatically goes to http://localhost:5000/api/products
const response = await axios.get('/api/products')
```

## 🎯 Redux Store Structure

### Cart State
```javascript
{
  items: [],
  total: 0,
  quantity: 0
}
```

### Products State
```javascript
{
  items: [],
  loading: false,
  error: null
}
```

###Auth State
```javascript
{
  isLoggedIn: false,
  user: null,
  loading: false,
  error: null
}
```

### Filters State
```javascript
{
  searchQuery: '',
  selectedCategory: 'all',
  priceRange: { min: 0, max: 10000 },
  sortBy: 'relevance',
  rating: 0
}
```

## 🔑 Demo Credentials

- Email: any@email.com
- Password: any password
- Promo Code: SAVE10 (10% discount)

## 📖 Key Components

### Navbar
- Search functionality
- Cart icon with counter
- User account menu
- Responsive mobile menu

### ProductCard
- Product image with zoom effect
- Price display with discount
- Rating and reviews
- Add to cart functionality
- Wishlist button

### Sidebar/Filters
- Category filter
- Price range slider
- Rating filter
- Sort options
- Reset filters button

### Cart
- Product list with images
- Quantity adjustment
- Item removal
- Order summary
- Promo code application

### Checkout
- Shipping address form
- Payment method selection
- Order summary
- Order confirmation

## 🚀 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag dist folder to Netlify
```

### GitHub Pages
```bash
# Configure vite.config.js
npm run build
# Push dist to gh-pages branch
```

## 📚 Useful Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Format with prettier (optional)
npm run format
```

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite](https://vitejs.dev)
- [React Router](https://reactrouter.com)

## 🐛 Troubleshooting

**Port already in use**
```bash
# Change port in vite.config.js
server: { port: 3000 }
```

**Module not found**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Hot reload not working**
```bash
# Restart dev server
npm run dev
```

## 📝 Environment Variables

Create `.env` file:
```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_ENV=development
```

## 🤝 Integration with Backend

API endpoints to implement:
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders

---

**Built with ❤️ using React & Tailwind CSS**
