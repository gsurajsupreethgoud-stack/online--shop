const express = require('express')
const router = express.Router()

// Mock user data (in production, use database)
const users = []

// POST login
router.post('/login', (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password required'
    })
  }

  // Mock login - in production, verify with database
  const user = {
    id: 1,
    name: email.split('@')[0],
    email: email,
    phone: '+91-9999999999'
  }

  res.json({
    success: true,
    message: 'Login successful',
    data: user,
    token: 'mock-jwt-token'
  })
})

// POST register
router.post('/register', (req, res) => {
  const { firstName, lastName, email, password, confirmPassword } = req.body

  if (!firstName || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields'
    })
  }

  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: 'Passwords do not match'
    })
  }

  // Mock register - in production, save to database
  const newUser = {
    id: users.length + 1,
    firstName,
    lastName,
    email,
    createdAt: new Date()
  }

  users.push(newUser)

  res.status(201).json({
    success: true,
    message: 'Registration successful',
    data: newUser,
    token: 'mock-jwt-token'
  })
})

// GET current user (would require authentication middleware)
router.get('/me', (req, res) => {
  res.json({
    success: true,
    message: 'User fetched',
    data: {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com'
    }
  })
})

module.exports = router
