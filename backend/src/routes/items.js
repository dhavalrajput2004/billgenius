import express from 'express'
import { PrismaClient } from '@prisma/client'
import { body, validationResult } from 'express-validator'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()
const prisma = new PrismaClient()

// All routes require authentication
router.use(authenticateToken)

// Get all items for user
router.get('/', async (req, res) => {
  try {
    const items = await prisma.item.findMany({
      where: { userId: req.userId },
      orderBy: { name: 'asc' },
    })

    res.json(items)
  } catch (error) {
    console.error('Get items error:', error)
    res.status(500).json({ message: 'Failed to fetch items' })
  }
})

// Get single item
router.get('/:id', async (req, res) => {
  try {
    const item = await prisma.item.findFirst({
      where: {
        id: parseInt(req.params.id),
        userId: req.userId,
      },
    })

    if (!item) {
      return res.status(404).json({ message: 'Item not found' })
    }

    res.json(item)
  } catch (error) {
    console.error('Get item error:', error)
    res.status(500).json({ message: 'Failed to fetch item' })
  }
})

// Create item
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('price').isFloat({ min: 0 }).withMessage('Valid price is required'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { name, description, price, unit } = req.body

      const item = await prisma.item.create({
        data: {
          name,
          description,
          price: parseFloat(price),
          unit: unit || 'pcs',
          userId: req.userId,
        },
      })

      res.status(201).json(item)
    } catch (error) {
      console.error('Create item error:', error)
      res.status(500).json({ message: 'Failed to create item' })
    }
  }
)

// Update item
router.put('/:id', async (req, res) => {
  try {
    const itemId = parseInt(req.params.id)

    // Check if item exists and belongs to user
    const existingItem = await prisma.item.findFirst({
      where: {
        id: itemId,
        userId: req.userId,
      },
    })

    if (!existingItem) {
      return res.status(404).json({ message: 'Item not found' })
    }

    const { name, description, price, unit } = req.body

    const item = await prisma.item.update({
      where: { id: itemId },
      data: {
        name,
        description,
        price: price ? parseFloat(price) : undefined,
        unit,
      },
    })

    res.json(item)
  } catch (error) {
    console.error('Update item error:', error)
    res.status(500).json({ message: 'Failed to update item' })
  }
})

// Delete item
router.delete('/:id', async (req, res) => {
  try {
    const itemId = parseInt(req.params.id)

    // Check if item exists and belongs to user
    const existingItem = await prisma.item.findFirst({
      where: {
        id: itemId,
        userId: req.userId,
      },
    })

    if (!existingItem) {
      return res.status(404).json({ message: 'Item not found' })
    }

    await prisma.item.delete({
      where: { id: itemId },
    })

    res.json({ message: 'Item deleted successfully' })
  } catch (error) {
    console.error('Delete item error:', error)
    res.status(500).json({ message: 'Failed to delete item' })
  }
})

export default router
