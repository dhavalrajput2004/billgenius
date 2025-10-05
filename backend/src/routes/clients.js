import express from 'express'
import { PrismaClient } from '@prisma/client'
import { body, validationResult } from 'express-validator'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()
const prisma = new PrismaClient()

// All routes require authentication
router.use(authenticateToken)

// Get all clients for user
router.get('/', async (req, res) => {
  try {
    const clients = await prisma.client.findMany({
      where: { userId: req.userId },
      orderBy: { name: 'asc' },
    })

    res.json(clients)
  } catch (error) {
    console.error('Get clients error:', error)
    res.status(500).json({ message: 'Failed to fetch clients' })
  }
})

// Get single client
router.get('/:id', async (req, res) => {
  try {
    const client = await prisma.client.findFirst({
      where: {
        id: parseInt(req.params.id),
        userId: req.userId,
      },
    })

    if (!client) {
      return res.status(404).json({ message: 'Client not found' })
    }

    res.json(client)
  } catch (error) {
    console.error('Get client error:', error)
    res.status(500).json({ message: 'Failed to fetch client' })
  }
})

// Create client
router.post(
  '/',
  [body('name').trim().notEmpty().withMessage('Name is required')],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { name, email, phone, address, gstin } = req.body

      const client = await prisma.client.create({
        data: {
          name,
          email,
          phone,
          address,
          gstin,
          userId: req.userId,
        },
      })

      res.status(201).json(client)
    } catch (error) {
      console.error('Create client error:', error)
      res.status(500).json({ message: 'Failed to create client' })
    }
  }
)

// Update client
router.put('/:id', async (req, res) => {
  try {
    const clientId = parseInt(req.params.id)

    // Check if client exists and belongs to user
    const existingClient = await prisma.client.findFirst({
      where: {
        id: clientId,
        userId: req.userId,
      },
    })

    if (!existingClient) {
      return res.status(404).json({ message: 'Client not found' })
    }

    const { name, email, phone, address, gstin } = req.body

    const client = await prisma.client.update({
      where: { id: clientId },
      data: {
        name,
        email,
        phone,
        address,
        gstin,
      },
    })

    res.json(client)
  } catch (error) {
    console.error('Update client error:', error)
    res.status(500).json({ message: 'Failed to update client' })
  }
})

// Delete client
router.delete('/:id', async (req, res) => {
  try {
    const clientId = parseInt(req.params.id)

    // Check if client exists and belongs to user
    const existingClient = await prisma.client.findFirst({
      where: {
        id: clientId,
        userId: req.userId,
      },
    })

    if (!existingClient) {
      return res.status(404).json({ message: 'Client not found' })
    }

    // Check if client has bills
    const billCount = await prisma.bill.count({
      where: { clientId },
    })

    if (billCount > 0) {
      return res.status(400).json({
        message: 'Cannot delete client with existing bills',
      })
    }

    await prisma.client.delete({
      where: { id: clientId },
    })

    res.json({ message: 'Client deleted successfully' })
  } catch (error) {
    console.error('Delete client error:', error)
    res.status(500).json({ message: 'Failed to delete client' })
  }
})

export default router
