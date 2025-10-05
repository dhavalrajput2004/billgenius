import express from 'express'
import { PrismaClient } from '@prisma/client'
import { body, validationResult } from 'express-validator'
import { authenticateToken } from '../middleware/auth.js'
import { generateBillPDF } from '../utils/pdfGenerator.js'

const router = express.Router()
const prisma = new PrismaClient()

// All routes require authentication
router.use(authenticateToken)

// Get all bills for user
router.get('/', async (req, res) => {
  try {
    const bills = await prisma.bill.findMany({
      where: { userId: req.userId },
      include: {
        client: true,
        items: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    res.json(bills)
  } catch (error) {
    console.error('Get bills error:', error)
    res.status(500).json({ message: 'Failed to fetch bills' })
  }
})

// Get single bill
router.get('/:id', async (req, res) => {
  try {
    const bill = await prisma.bill.findFirst({
      where: {
        id: parseInt(req.params.id),
        userId: req.userId,
      },
      include: {
        client: true,
        items: true,
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    })

    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' })
    }

    res.json(bill)
  } catch (error) {
    console.error('Get bill error:', error)
    res.status(500).json({ message: 'Failed to fetch bill' })
  }
})

// Create bill
router.post(
  '/',
  [
    body('billNumber').notEmpty().withMessage('Bill number is required'),
    body('date').isISO8601().withMessage('Valid date is required'),
    body('clientId').isInt().withMessage('Valid client ID is required'),
    body('items').isArray({ min: 1 }).withMessage('At least one item is required'),
    body('subtotal').isFloat({ min: 0 }).withMessage('Valid subtotal is required'),
    body('tax').isFloat({ min: 0 }).withMessage('Valid tax is required'),
    body('total').isFloat({ min: 0 }).withMessage('Valid total is required'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const {
        billNumber,
        date,
        dueDate,
        clientId,
        items,
        subtotal,
        tax,
        taxRate,
        total,
        status,
        notes,
      } = req.body

      // Check if bill number already exists for this user
      const existingBill = await prisma.bill.findFirst({
        where: {
          userId: req.userId,
          billNumber,
        },
      })

      if (existingBill) {
        return res.status(400).json({ message: 'Bill number already exists' })
      }

      // Create bill with items
      const bill = await prisma.bill.create({
        data: {
          billNumber,
          date: new Date(date),
          dueDate: dueDate ? new Date(dueDate) : null,
          subtotal,
          tax,
          taxRate: taxRate || 18,
          total,
          status: status || 'pending',
          notes,
          userId: req.userId,
          clientId,
          items: {
            create: items.map((item) => ({
              description: item.description,
              quantity: item.quantity,
              price: item.price,
              itemId: item.itemId, // Add the itemId to link to the Item model
            })),
          },
        },
        include: {
          client: true,
          items: {
            include: {
              item: true  // Include the related item
            }
          },
        },
      })

      res.status(201).json(bill)
    } catch (error) {
      console.error('Create bill error:', error)
      res.status(500).json({ message: 'Failed to create bill' })
    }
  }
)

// Update bill
router.put('/:id', async (req, res) => {
  try {
    const billId = parseInt(req.params.id)

    // Check if bill exists and belongs to user
    const existingBill = await prisma.bill.findFirst({
      where: {
        id: billId,
        userId: req.userId,
      },
    })

    if (!existingBill) {
      return res.status(404).json({ message: 'Bill not found' })
    }

    const {
      billNumber,
      date,
      dueDate,
      clientId,
      items,
      subtotal,
      tax,
      taxRate,
      total,
      status,
      notes,
    } = req.body

    // Delete existing items and create new ones
    await prisma.billItem.deleteMany({
      where: { billId },
    })

    const bill = await prisma.bill.update({
      where: { id: billId },
      data: {
        billNumber,
        date: date ? new Date(date) : undefined,
        dueDate: dueDate ? new Date(dueDate) : null,
        subtotal,
        tax,
        taxRate,
        total,
        status,
        notes,
        clientId,
        items: items
          ? {
              create: items.map((item) => ({
                description: item.description,
                quantity: item.quantity,
                price: item.price,
              })),
            }
          : undefined,
      },
      include: {
        client: true,
        items: true,
      },
    })

    res.json(bill)
  } catch (error) {
    console.error('Update bill error:', error)
    res.status(500).json({ message: 'Failed to update bill' })
  }
})

// Delete bill
router.delete('/:id', async (req, res) => {
  try {
    const billId = parseInt(req.params.id)

    // Check if bill exists and belongs to user
    const existingBill = await prisma.bill.findFirst({
      where: {
        id: billId,
        userId: req.userId,
      },
    })

    if (!existingBill) {
      return res.status(404).json({ message: 'Bill not found' })
    }

    await prisma.bill.delete({
      where: { id: billId },
    })

    res.json({ message: 'Bill deleted successfully' })
  } catch (error) {
    console.error('Delete bill error:', error)
    res.status(500).json({ message: 'Failed to delete bill' })
  }
})

// Download bill as PDF
router.get('/:id/pdf', async (req, res) => {
  try {
    const bill = await prisma.bill.findFirst({
      where: {
        id: parseInt(req.params.id),
        userId: req.userId,
      },
      include: {
        client: true,
        items: true,
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    })

    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' })
    }

    const pdfBuffer = await generateBillPDF(bill)

    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=bill-${bill.billNumber}.pdf`
    )
    res.send(pdfBuffer)
  } catch (error) {
    console.error('Generate PDF error:', error)
    res.status(500).json({ message: 'Failed to generate PDF' })
  }
})

export default router
