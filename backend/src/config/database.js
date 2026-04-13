// Fix for database integration guide
// This file documents how to integrate MongoDB with the backend

/*
## MongoDB Integration Steps

1. Install MongoDB tools:
   npm install mongodb mongoose

2. Create connection file at backend/src/config/database.js:

   const mongoose = require('mongoose')

   const connectDB = async () => {
     try {
       await mongoose.connect(process.env.MONGODB_URI, {
         useNewUrlParser: true,
         useUnifiedTopology: true
       })
       console.log('✅ MongoDB connected')
     } catch (error) {
       console.error('❌ MongoDB connection error:', error)
       process.exit(1)
     }
   }

   module.exports = connectDB

3. Update backend/src/index.js to call connectDB()

4. Create models in backend/src/models/ for:
   - Product
   - User
   - Order
   - Cart

5. Update routes to use database models instead of mock data

6. Start MongoDB:
   mongod

7. Run backend:
   npm run dev
*/
