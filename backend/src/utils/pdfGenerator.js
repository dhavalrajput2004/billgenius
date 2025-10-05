import PDFDocument from 'pdfkit'

export async function generateBillPDF(bill) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50 })
      const chunks = []

      doc.on('data', (chunk) => chunks.push(chunk))
      doc.on('end', () => resolve(Buffer.concat(chunks)))
      doc.on('error', reject)

      // Helper function to format currency
      const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency: 'INR',
        }).format(amount)
      }

      // Helper function to format date
      const formatDate = (date) => {
        return new Intl.DateFormat('en-IN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }).format(new Date(date))
      }

      // Header
      doc
        .fontSize(28)
        .fillColor('#2563eb')
        .text('INVOICE', 50, 50)
        .fontSize(10)
        .fillColor('#666666')
        .text(bill.user.name, 50, 85)
        .text(bill.user.email, 50, 100)

      // Bill Number and Date
      doc
        .fontSize(10)
        .fillColor('#000000')
        .text(`Invoice #: ${bill.billNumber}`, 400, 50, { align: 'right' })
        .fillColor('#666666')
        .text(`Date: ${formatDate(bill.date)}`, 400, 65, { align: 'right' })

      if (bill.dueDate) {
        doc.text(`Due Date: ${formatDate(bill.dueDate)}`, 400, 80, {
          align: 'right',
        })
      }

      // Bill To
      doc
        .fontSize(12)
        .fillColor('#000000')
        .text('Bill To:', 50, 150)
        .fontSize(10)
        .fillColor('#666666')
        .text(bill.client.name, 50, 170)

      if (bill.client.email) {
        doc.text(bill.client.email, 50, 185)
      }
      if (bill.client.phone) {
        doc.text(bill.client.phone, 50, 200)
      }
      if (bill.client.address) {
        doc.text(bill.client.address, 50, 215, { width: 250 })
      }
      if (bill.client.gstin) {
        doc.text(`GSTIN: ${bill.client.gstin}`, 50, 240)
      }

      // Items Table
      const tableTop = 300
      const itemCodeX = 50
      const descriptionX = 150
      const quantityX = 350
      const priceX = 420
      const amountX = 490

      // Table Header
      doc
        .fontSize(10)
        .fillColor('#000000')
        .text('Item', itemCodeX, tableTop, { bold: true })
        .text('Description', descriptionX, tableTop)
        .text('Qty', quantityX, tableTop)
        .text('Price', priceX, tableTop)
        .text('Amount', amountX, tableTop)

      // Draw line under header
      doc
        .strokeColor('#cccccc')
        .lineWidth(1)
        .moveTo(50, tableTop + 15)
        .lineTo(550, tableTop + 15)
        .stroke()

      // Table Items
      let position = tableTop + 30
      doc.fontSize(9).fillColor('#666666')

      bill.items.forEach((item, index) => {
        const amount = item.quantity * item.price

        doc
          .text(index + 1, itemCodeX, position)
          .text(item.description, descriptionX, position, { width: 180 })
          .text(item.quantity.toString(), quantityX, position)
          .text(formatCurrency(item.price), priceX, position)
          .text(formatCurrency(amount), amountX, position)

        position += 25
      })

      // Draw line before totals
      position += 10
      doc
        .strokeColor('#cccccc')
        .lineWidth(1)
        .moveTo(350, position)
        .lineTo(550, position)
        .stroke()

      // Totals
      position += 20
      doc
        .fontSize(10)
        .fillColor('#666666')
        .text('Subtotal:', 350, position)
        .text(formatCurrency(bill.subtotal), 490, position)

      position += 20
      doc
        .text(`Tax (${bill.taxRate}%):`, 350, position)
        .text(formatCurrency(bill.tax), 490, position)

      position += 20
      doc
        .strokeColor('#cccccc')
        .lineWidth(1)
        .moveTo(350, position)
        .lineTo(550, position)
        .stroke()

      position += 20
      doc
        .fontSize(12)
        .fillColor('#000000')
        .text('Total:', 350, position, { bold: true })
        .text(formatCurrency(bill.total), 490, position)

      // Notes
      if (bill.notes) {
        position += 60
        doc
          .fontSize(10)
          .fillColor('#000000')
          .text('Notes:', 50, position)
          .fontSize(9)
          .fillColor('#666666')
          .text(bill.notes, 50, position + 15, { width: 500 })
      }

      // Footer
      const footerY = 750
      doc
        .fontSize(8)
        .fillColor('#999999')
        .text('Thank you for your business!', 50, footerY, {
          align: 'center',
          width: 500,
        })

      // Status badge
      const statusY = 50
      const statusX = 300
      const statusColor = bill.status === 'paid' ? '#10b981' : '#f59e0b'
      const statusText = bill.status.toUpperCase()

      doc
        .rect(statusX, statusY, 80, 25)
        .fillAndStroke(statusColor, statusColor)
        .fillColor('#ffffff')
        .fontSize(10)
        .text(statusText, statusX, statusY + 7, {
          width: 80,
          align: 'center',
        })

      doc.end()
    } catch (error) {
      reject(error)
    }
  })
}
