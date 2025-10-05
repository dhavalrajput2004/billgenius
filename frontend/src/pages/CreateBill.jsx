import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { useBillStore, useClientStore, useItemStore } from '../store/useStore'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Select } from '../components/ui/select'
import { Textarea } from '../components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Plus, Trash2, Save } from 'lucide-react'
import { generateBillNumber, formatCurrency } from '../lib/utils'

export default function CreateBill() {
  const navigate = useNavigate()
  const { createBill } = useBillStore()
  const { clients, fetchClients } = useClientStore()
  const { items, fetchItems } = useItemStore()

  const [loading, setLoading] = useState(false)
  const [billData, setBillData] = useState({
    billNumber: generateBillNumber(),
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    clientId: '',
    status: 'pending',
    notes: '',
    taxRate: 18,
  })

  const [billItems, setBillItems] = useState([
    { itemId: '', description: '', quantity: 1, price: 0 },
  ])

  useEffect(() => {
    fetchClients()
    fetchItems()
  }, [fetchClients, fetchItems])

  const handleAddItem = () => {
    setBillItems([
      ...billItems,
      { itemId: '', description: '', quantity: 1, price: 0 },
    ])
  }

  const handleRemoveItem = (index) => {
    setBillItems(billItems.filter((_, i) => i !== index))
  }

  const handleItemChange = (index, field, value) => {
    const newItems = [...billItems]
    newItems[index][field] = value

    // If item is selected from dropdown, populate description and price
    if (field === 'itemId' && value) {
      const selectedItem = items.find((item) => item.id === parseInt(value))
      if (selectedItem) {
        newItems[index].description = selectedItem.description
        newItems[index].price = selectedItem.price
      }
    }

    setBillItems(newItems)
  }

  const calculateSubtotal = () => {
    return billItems.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    )
  }

  const calculateTax = () => {
    return (calculateSubtotal() * billData.taxRate) / 100
  }

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const billPayload = {
        ...billData,
        clientId: parseInt(billData.clientId),
        items: billItems.map((item) => ({
          description: item.description,
          quantity: parseInt(item.quantity),
          price: parseFloat(item.price),
        })),
        subtotal: calculateSubtotal(),
        tax: calculateTax(),
        total: calculateTotal(),
      }

      await createBill(billPayload)
      navigate('/bills')
    } catch (error) {
      alert('Failed to create bill: ' + (error.response?.data?.message || error.message))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create New Bill</h1>
          <p className="text-muted-foreground mt-1">
            Fill in the details to generate a professional bill
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Bill Details */}
          <Card>
            <CardHeader>
              <CardTitle>Bill Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="billNumber">Bill Number</Label>
                  <Input
                    id="billNumber"
                    value={billData.billNumber}
                    onChange={(e) =>
                      setBillData({ ...billData, billNumber: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="client">Client *</Label>
                  <Select
                    id="client"
                    value={billData.clientId}
                    onChange={(e) =>
                      setBillData({ ...billData, clientId: e.target.value })
                    }
                    required
                  >
                    <option value="">Select a client</option>
                    {clients.map((client) => (
                      <option key={client.id} value={client.id}>
                        {client.name}
                      </option>
                    ))}
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Bill Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={billData.date}
                    onChange={(e) =>
                      setBillData({ ...billData, date: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={billData.dueDate}
                    onChange={(e) =>
                      setBillData({ ...billData, dueDate: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    id="status"
                    value={billData.status}
                    onChange={(e) =>
                      setBillData({ ...billData, status: e.target.value })
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="taxRate">Tax Rate (%)</Label>
                  <Input
                    id="taxRate"
                    type="number"
                    step="0.01"
                    value={billData.taxRate}
                    onChange={(e) =>
                      setBillData({
                        ...billData,
                        taxRate: parseFloat(e.target.value),
                      })
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Items */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Items</CardTitle>
                <Button type="button" variant="outline" onClick={handleAddItem}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {billItems.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 gap-4 items-end p-4 border rounded-lg"
                >
                  <div className="col-span-12 md:col-span-3 space-y-2">
                    <Label>Select Item (Optional)</Label>
                    <Select
                      value={item.itemId}
                      onChange={(e) =>
                        handleItemChange(index, 'itemId', e.target.value)
                      }
                    >
                      <option value="">Custom item</option>
                      {items.map((savedItem) => (
                        <option key={savedItem.id} value={savedItem.id}>
                          {savedItem.name}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div className="col-span-12 md:col-span-4 space-y-2">
                    <Label>Description *</Label>
                    <Input
                      value={item.description}
                      onChange={(e) =>
                        handleItemChange(index, 'description', e.target.value)
                      }
                      placeholder="Item description"
                      required
                    />
                  </div>

                  <div className="col-span-6 md:col-span-2 space-y-2">
                    <Label>Quantity *</Label>
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        handleItemChange(index, 'quantity', e.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="col-span-6 md:col-span-2 space-y-2">
                    <Label>Price *</Label>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      value={item.price}
                      onChange={(e) =>
                        handleItemChange(index, 'price', e.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="col-span-12 md:col-span-1">
                    {billItems.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveItem(index)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Totals */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-3 max-w-sm ml-auto">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="font-medium">
                    {formatCurrency(calculateSubtotal())}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Tax ({billData.taxRate}%):
                  </span>
                  <span className="font-medium">
                    {formatCurrency(calculateTax())}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-3">
                  <span>Total:</span>
                  <span>{formatCurrency(calculateTotal())}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Add any additional notes or terms..."
                value={billData.notes}
                onChange={(e) =>
                  setBillData({ ...billData, notes: e.target.value })
                }
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/bills')}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? 'Creating...' : 'Create Bill'}
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  )
}
