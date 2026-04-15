const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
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
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
)

const User = mongoose.model('User', userSchema)

// Sample users data
const sampleUsers = [
  {
    firstName: 'Raj',
    lastName: 'Kumar',
    email: 'raj@example.com',
    password: 'password123',
    phone: '+91-9876543210',
    address: '123 Main Street',
    city: 'Mumbai',
    state: 'Maharashtra',
    zipCode: '400001'
  },
  {
    firstName: 'Priya',
    lastName: 'Singh',
    email: 'priya@example.com',
    password: 'password123',
    phone: '+91-9123456789',
    address: '456 Oak Avenue',
    city: 'Delhi',
    state: 'Delhi',
    zipCode: '110001'
  },
  {
    firstName: 'Ahmed',
    lastName: 'Khan',
    email: 'ahmed@example.com',
    password: 'password123',
    phone: '+91-9999888877',
    address: '789 Krishna Road',
    city: 'Bangalore',
    state: 'Karnataka',
    zipCode: '560001'
  },
  {
    firstName: 'Ananya',
    lastName: 'Sharma',
    email: 'ananya@example.com',
    password: 'password123',
    phone: '+91-9555666777',
    address: '321 Temple Lane',
    city: 'Pune',
    state: 'Maharashtra',
    zipCode: '411001'
  },
  {
    firstName: 'Vikram',
    lastName: 'Patel',
    email: 'vikram@example.com',
    password: 'password123',
    phone: '+91-9222333444',
    address: '654 Garden Street',
    city: 'Ahmedabad',
    state: 'Gujarat',
    zipCode: '380001'
  }
]

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/onlinestore')
    console.log('✅ Connected to MongoDB')

    // Clear existing users
    await User.deleteMany({})
    console.log('🗑️  Cleared existing users')

    // Hash passwords and create users
    const hashedUsers = await Promise.all(
      sampleUsers.map(async (user) => {
        const salt = await bcrypt.genSalt(10)
        return {
          ...user,
          password: await bcrypt.hash(user.password, salt)
        }
      })
    )

    // Insert users
    const result = await User.insertMany(hashedUsers)
    console.log(`✅ Created ${result.length} sample users:`)
    console.log('\n📋 Sample Users Created:')
    console.log('─'.repeat(70))
    
    result.forEach((user, index) => {
      console.log(`${index + 1}. ${user.firstName} ${user.lastName}`)
      console.log(`   Email: ${user.email}`)
      console.log(`   Password: password123 (hashed in DB)`)
      console.log(`   Phone: ${user.phone}`)
      console.log(`   City: ${user.city}`)
      console.log('─'.repeat(70))
    })

    console.log('\n🎉 Database seeded successfully!')
    console.log('\n📝 Test Login Credentials:')
    console.log('─'.repeat(70))
    console.log('Email: raj@example.com | Password: password123')
    console.log('Email: priya@example.com | Password: password123')
    console.log('Email: ahmed@example.com | Password: password123')
    console.log('Email: ananya@example.com | Password: password123')
    console.log('Email: vikram@example.com | Password: password123')
    console.log('─'.repeat(70))

    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding database:', error.message)
    process.exit(1)
  }
}

seedDatabase()
