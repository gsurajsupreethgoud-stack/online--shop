# Complete Setup Guide - OnlineStore Project

## 📋 Project Overview

Complete Blinkit-like e-commerce platform with:
- **Frontend**: React + Redux + Tailwind CSS (in `/frontend`)
- **Backend**: Node.js + Express API (in `/backend`)

## 🎯 Current Status

✅ **Frontend Complete**
- React application with Vite dev server
- Redux state management (cart, products, auth, filters)
- All 5 pages fully functional
- Mock product data
- Responsive design
- Ready for API integration

✅ **Backend Initialized**
- Express.js server setup
- 3 main route modules (products, auth, orders)
- Mock data for development
- CORS configured
- Ready for database integration

## 🚀 Quick Start (Local Development)

### Option 1: Using Mock Data (No Installation Required)

**Start Frontend:**
```bash
cd frontend
npm install        # First time only
npm run dev
```
Open: http://localhost:5173

**Start Backend:**
```bash
cd backend
npm install        # First time only
npm run dev
```
Server: http://localhost:5000

Both can run simultaneously on separate terminals.

### Option 2: Full Setup with MongoDB

#### Prerequisites
- Node.js 16+ installed
- MongoDB running locally or MongoDB Atlas account

#### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

#### Step 2: Configure Database

Edit `backend/.env`:
```
MONGODB_URI=mongodb://localhost:27017/online-store
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/online-store
```

#### Step 3: Connect Database

Create middleware and models (next steps in development).

#### Step 4: Start Services

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## 📁 Project Structure

```
awt project/
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── store/            # Redux store & slices
│   │   ├── services/         # API calls (Axios)
│   │   ├── config/           # API configuration
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
└── backend/
    ├── src/
    │   ├── routes/           # API endpoints
    │   ├── controllers/      # Business logic (ready)
    │   ├── models/           # Database schemas (ready)
    │   ├── middleware/       # Auth & validation (ready)
    │   ├── config/           # Database config
    │   └── index.js          # Express server
    ├── package.json
    ├── .env
    └── README.md
```

## 🔌 API Endpoints (Already Working)

### Health Check
```
GET http://localhost:5000/api/health
```

### Products
```
GET    http://localhost:5000/api/products
GET    http://localhost:5000/api/products/1
POST   http://localhost:5000/api/products
```

### Authentication
```
POST   http://localhost:5000/api/auth/login
POST   http://localhost:5000/api/auth/register
```

### Orders
```
GET    http://localhost:5000/api/orders
POST   http://localhost:5000/api/orders
```

## 🧠 Frontend-Backend Integration

### How Data Flows

1. **Frontend Action** (e.g., User clicks "Buy")
   ↓
2. **Redux Dispatch** (Updates local state)
   ↓
3. **API Call** (axios sends request to backend)
   ↓
4. **Backend Processing** (Route → Controller → Database)
   ↓
5. **Response** (Backend returns data)
   ↓
6. **Update Redux** (Frontend updates state with real data)

### Example: Fetch Products

**Backend** (`backend/src/routes/productRoutes.js`):
```javascript
router.get('/', (req, res) => {
  // Currently uses mock data
  // Future: Query MongoDB
  res.json({ success: true, data: products })
})
```

**Frontend** (`frontend/src/services/api.js`):
```javascript
export const productService = {
  getAll: (params) => axiosInstance.get('/products', { params })
}
```

**In React Component**:
```javascript
const dispatch = useDispatch()

useEffect(() => {
  dispatch(fetchProducts()) // Redux thunk would call productService.getAll()
}, [])
```

## 🔄 Development Workflow

### Day 1: Start Mock Development
1. Run frontend dev server (uses mock data)
2. Build components, test UI
3. Configure Redux slices

### Day 2: Start Backend
1. Run backend dev server (mock data)
2. Test API endpoints with Postman
3. Frontend automatically calls backend (proxy configured)

### Day 3: Database Integration
1. Set up MongoDB
2. Create models
3. Replace mock data with database queries
4. Frontend continues to work without changes

### Day 4+: Features & Deployment
- Payment gateway integration
- Admin dashboard
- User authentication
- Email notifications
- Deploy to production

## 🧪 Testing Endpoints

### Using cURL

**Test Backend Health:**
```bash
curl http://localhost:5000/api/health
```

**Get All Products:**
```bash
curl "http://localhost:5000/api/products?category=fruits"
```

**Create Order:**
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [{"id": 1, "quantity": 2}],
    "totalAmount": 500,
    "shippingAddress": {"city": "Mumbai"}
  }'
```

**User Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Using Postman

1. Create new collection "OnlineStore"
2. Add requests:
   - `GET http://localhost:5000/api/products`
   - `POST http://localhost:5000/api/auth/login`
   - etc.
3. Test with mock data

## 🐛 Troubleshooting

### Frontend shows "Cannot GET /api/products"
- **Cause**: Backend not running
- **Fix**: Start backend with `npm run dev` in backend folder

### CORS Error
- **Cause**: Backend CORS configuration incorrect
- **Fix**: Check `.env` → `CORS_ORIGIN=http://localhost:5173`

### Port already in use
- **Port 5000 (Backend)**: Change in `.env` → `PORT=5001`
- **Port 5173 (Frontend)**: Vite auto-selects next port

### MongoDB connection failed
- **Cause**: MongoDB not running
- **Fix**: Start MongoDB: `mongod` (local) or check MongoDB Atlas

### npm dependencies not found
- **Fix**: Delete `node_modules` and `package-lock.json`, then `npm install`

## 📚 Next Steps (TODO)

### Backend Development
- [ ] Create MongoDB models (Product, User, Order)
- [ ] Implement authentication middleware (JWT)
- [ ] Add input validation
- [ ] Create controllers for business logic
- [ ] Add error handling
- [ ] Set up email notifications

### Frontend Enhancement
- [ ] Use real API instead of mock data
- [ ] Implement actual user authentication
- [ ] Add loading states and error handling
- [ ] Implement real payment gateway
- [ ] Add order tracking
- [ ] User profile management

### Deployment
- [ ] Deploy frontend to Vercel
- [ ] Deploy backend to Railway/Heroku
- [ ] Set up environment variables
- [ ] Configure production database
- [ ] Set up CI/CD pipeline

## 🚀 Deployment

### Frontend (Vercel)
```bash
npm install -g vercel
cd frontend
vercel
```

### Backend (Railway)
```bash
npm install -g railway
cd backend
railway init
railway up
```

## 📞 Support & Resources

- **Express.js**: https://expressjs.com
- **React**: https://react.dev
- **Redux**: https://redux.js.org
- **Tailwind**: https://tailwindcss.com
- **MongoDB**: https://docs.mongodb.com
- **Vite**: https://vitejs.dev

## 🎉 You're Ready!

Your e-commerce platform is ready for development. Start with:

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

Then open http://localhost:5173 in your browser.

Happy coding! 🚀
