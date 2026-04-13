# Backend - OnlineStore API

Node.js/Express backend API for the OnlineStore e-commerce application.

## 📂 Project Structure

```
backend/
├── src/
│   ├── routes/
│   │   ├── productRoutes.js    # Product CRUD operations
│   │   ├── authRoutes.js       # Authentication endpoints
│   │   └── orderRoutes.js      # Order management
│   │
│   ├── controllers/            # Route controllers (ready to add)
│   ├── models/                 # Database models (ready to add)
│   ├── middleware/             # Auth and custom middleware
│   └── index.js                # Express server setup
│
├── package.json                # Dependencies
├── .env.example                # Environment variables template
└── .gitignore                  # Git ignore rules
```

## 🚀 Quick Start

### Installation

```bash
cd backend
npm install
```

### Configuration

Create `.env` file from template:
```bash
cp .env.example .env
```

Edit `.env` with your settings:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/online-store
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

### Development Server

```bash
npm run dev
```

Server starts at `http://localhost:5000`

### Production

```bash
npm start
```

## 📡 API Endpoints

### Products
```
GET    /api/products              # Get all products
GET    /api/products/:id          # Get single product
POST   /api/products              # Create product (admin)
PUT    /api/products/:id          # Update product (admin)
DELETE /api/products/:id          # Delete product (admin)
```

### Authentication
```
POST   /api/auth/register         # Register user
POST   /api/auth/login            # Login user
GET    /api/auth/me               # Get current user
POST   /api/auth/logout           # Logout user
```

### Orders
```
GET    /api/orders                # Get all orders
GET    /api/orders/:id            # Get single order
POST   /api/orders                # Create order
PUT    /api/orders/:id            # Update order status
DELETE /api/orders/:id            # Cancel order
```

## 🛠️ Tech Stack

- **Express.js**: Web framework
- **Node.js**: Runtime
- **MongoDB**: Database (optional, currently using mock data)
- **Mongoose**: ODM (ready to integrate)
- **JWT**: Authentication
- **Cors**: Cross-origin requests
- **Dotenv**: Environment variables

## 📦 Dependencies

```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1",
  "mongoose": "^8.0.0",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.1.2",
  "validator": "^13.11.0"
}
```

## 🔌 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "status": 400
}
```

## 🔐 Authentication

JWT tokens are used for protected routes. Include token in header:
```
Authorization: Bearer <your_token>
```

## 🗄️ Database Integration

Currently using mock data. To integrate MongoDB:

1. **Install Mongoose**
```bash
npm install mongoose
```

2. **Create Models** in `src/models/`

3. **Update Routes** to use database queries

4. **Connect to MongoDB** in `src/index.js`:
```javascript
const mongoose = require('mongoose')

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err))
```

## 📝 Example API Requests

### Get All Products
```bash
curl http://localhost:5000/api/products?category=fruits&sortBy=price-low
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [...],
    "shippingAddress": {...},
    "paymentMethod": "card",
    "totalAmount": 500
  }'
```

### User Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

## 🧪 Testing

```bash
npm test
```

## 📚 Project Roadmap

- [ ] MongoDB integration
- [ ] JWT authentication middleware
- [ ] Input validation with joi/express-validator
- [ ] Error handling middleware
- [ ] Logging with winston/morgan
- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Rate limiting
- [ ] API documentation (Swagger)

## 🔗 Integration with Frontend

Frontend is configured to proxy requests to backend:

Frontend `.env`:
```
VITE_API_BASE_URL=http://localhost:5000/api
```

Frontend will automatically forward requests:
```
http://localhost:5173/api/products → http://localhost:5000/api/products
```

## 🐛 Common Issues

**Port already in use**
```bash
# Change port in .env
PORT=5001
```

**CORS errors**
```bash
# Update CORS_ORIGIN in .env with frontend URL
CORS_ORIGIN=http://localhost:5173
```

**MongoDB connection failed**
```bash
# Ensure MongoDB is running
mongod

# Or use MongoDB Atlas (cloud)
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
```

## 📖 Documentation

- [Express.js Docs](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [JWT Info](https://jwt.io)
- [REST API Best Practices](https://restfulapi.net)

## 🚀 Deployment

### Heroku
```bash
heroku login
heroku create app-name
git push heroku main
```

### Railway
```bash
railway init
railway up
```

### DigitalOcean
1. Create droplet
2. Install Node.js and npm
3. Clone repository
4. Install dependencies
5. Set environment variables
6. Use PM2 or supervisor for process management

## 📞 Support

For issues or questions:
- Check error logs
- Review API documentation
- Check GitHub issues
- Review environment variables

---

**Built with ❤️ using Express.js**
