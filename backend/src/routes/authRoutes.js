const express = require('express')
const router = express.Router()
const { register, login, getCurrentUser, getAllUsers } = require('../controllers/authController')

// POST register
router.post('/register', register)

// POST login
router.post('/login', login)

// GET current user
router.get('/me', getCurrentUser)

// GET all users (for admin/testing)
router.get('/users', getAllUsers)

module.exports = router
