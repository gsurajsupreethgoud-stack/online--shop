const express = require('express')
const router = express.Router()

// Mock orders data
const orders = []

// GET all orders
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: orders.length,
    data: orders
  })
})

// GET single order
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id)

  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    })
  }

  res.json({
    success: true,
    data: order
  })
})

// POST create order
router.post('/', (req, res) => {
  const { items, shippingAddress, paymentMethod, totalAmount } = req.body

  if (!items || items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Order must have items'
    })
  }

  const newOrder = {
    id: `ORD${Date.now()}`,
    items,
    shippingAddress,
    paymentMethod,
    totalAmount,
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date()
  }

  orders.push(newOrder)

  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    data: newOrder
  })
})

// PUT update order status
router.put('/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id)

  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    })
  }

  const { status } = req.body

  if (!status) {
    return res.status(400).json({
      success: false,
      message: 'Status is required'
    })
  }

  order.status = status
  order.updatedAt = new Date()

  res.json({
    success: true,
    message: 'Order updated',
    data: order
  })
})

module.exports = router
