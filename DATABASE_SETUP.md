# 🎉 Database Setup Complete!

## Database Status
✅ **MongoDB Connection:** `mongodb://localhost:27017/onlinestore`
✅ **Users in Database:** 5 sample users created
✅ **Backend API:** Running on `http://localhost:5000`
✅ **All Passwords:** Securely hashed with bcrypt

---

## 📝 Test Login Credentials

Use any of these credentials to login on the website:

| # | Name | Email | Password | City |
|---|------|-------|----------|------|
| 1 | Raj Kumar | raj@example.com | password123 | Mumbai |
| 2 | Priya Singh | priya@example.com | password123 | Delhi |
| 3 | Ahmed Khan | ahmed@example.com | password123 | Bangalore |
| 4 | Ananya Sharma | ananya@example.com | password123 | Pune |
| 5 | Vikram Patel | vikram@example.com | password123 | Ahmedabad |

---

## 🚀 How to Test on Website

### Step 1: Start Frontend (if not already running)
```bash
cd frontend
npm run dev
```
This will start the frontend on `http://localhost:5173`

### Step 2: Open Account Page
1. Go to `http://localhost:5173`
2. Click on **Account** in the navbar
3. You'll see the Login/Register page

### Step 3: Test Login
1. Click on the **Login** tab
2. Enter any email from the table above (e.g., `raj@example.com`)
3. Enter password: `password123`
4. Click **Login**
5. You should see the user profile page with their information!

### Step 4: Test New Registration
1. Click on the **Register** tab
2. Fill in the form with new user details
3. Click **Register**
4. The new user will be saved to MongoDB and you'll be logged in

---

## 📊 Database Management Scripts

### View All Users in Database
```bash
cd backend
node view-users.js
```
This shows all users with their full information (passwords excluded)

### Reseed Database (Clear & Recreate Sample Users)
```bash
cd backend
node seed-database.js
```
This clears all existing users and creates the 5 sample users again

---

## 🔄 How It Works

```
Website (React)
    ↓
Frontend sends login request
    ↓
Backend API (Express.js @ localhost:5000)
    ↓
MongoDB validates email & password hash
    ↓
Backend returns JWT token
    ↓
Frontend stores token & logs user in
    ↓
User profile displayed ✅
```

---

## ✅ Verification Checklist

- [x] MongoDB connected to `onlinestore` database
- [x] 5 sample users created with hashed passwords
- [x] Backend API running and connected to MongoDB
- [x] Frontend Account page configured with API endpoint
- [x] Login route validates credentials against database
- [x] Registration route stores new users to database
- [x] User profile data persists in database

---

## 🎯 What's Working

✅ User Registration - Saves to MongoDB
✅ User Login - Validates from MongoDB
✅ Password Hashing - Secured with bcrypt
✅ JWT Authentication - Token-based session
✅ User Profile Display - Shows logged-in user info
✅ Database Persistence - Data survives server restart

---

## 📞 Troubleshooting

**Issue:** Login fails with "Invalid email or password"
**Solution:** Check MongoDB connection with `node view-users.js`

**Issue:** Backend shows "MongoDB Connection Error"
**Solution:** Ensure MongoDB is running on port 27017

**Issue:** New registrations not showing in database
**Solution:** Check backend console for errors

---

Generated: April 15, 2026
