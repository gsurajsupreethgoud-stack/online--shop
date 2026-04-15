const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()

// User Schema
const userSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: { type: String, unique: true },
    password: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    zipCode: String,
    role: { type: String, default: 'user' },
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
  }
)

const User = mongoose.model('User', userSchema)

async function viewAllUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/onlinestore')
    console.log('✅ Connected to MongoDB\n')

    const users = await User.find().select('-password')
    
    if (users.length === 0) {
      console.log('❌ No users found in database')
      process.exit(0)
    }

    console.log(`📊 Total Users in Database: ${users.length}\n`)
    console.log('=' .repeat(80))
    
    users.forEach((user, index) => {
      console.log(`\n👤 User #${index + 1}`)
      console.log('─'.repeat(80))
      console.log(`   ID:        ${user._id}`)
      console.log(`   Name:      ${user.firstName} ${user.lastName}`)
      console.log(`   Email:     ${user.email}`)
      console.log(`   Phone:     ${user.phone || 'Not provided'}`)
      console.log(`   Address:   ${user.address || 'Not provided'}`)
      console.log(`   City:      ${user.city || 'Not provided'}`)
      console.log(`   State:     ${user.state || 'Not provided'}`)
      console.log(`   ZIP Code:  ${user.zipCode || 'Not provided'}`)
      console.log(`   Role:      ${user.role}`)
      console.log(`   Active:    ${user.isActive ? '✅ Yes' : '❌ No'}`)
      console.log(`   Created:   ${new Date(user.createdAt).toLocaleString()}`)
    })

    console.log('\n' + '='.repeat(80))
    console.log('\n✅ Database view successful!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Error viewing database:', error.message)
    process.exit(1)
  }
}

viewAllUsers()
