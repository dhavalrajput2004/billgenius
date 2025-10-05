import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import { useBillStore } from '../store/useStore'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Card, CardContent } from '../components/ui/card'
import { Plus, Search, Download, Eye, Trash2 } from 'lucide-react'
import { formatCurrency, formatDate } from '../lib/utils'

export default function Bills() {
  const { bills, fetchBills, deleteBill, downloadPDF, loading } = useBillStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    fetchBills()
  }, [fetchBills])

  const filteredBills = bills.filter((bill) => {
    const matchesSearch =
      bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.client?.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || bill.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this bill?')) {
      try {
        await deleteBill(id)
      } catch (error) {
        alert('Failed to delete bill')
      }
    }
  }

  const handleDownload = async (id) => {
    try {
      await downloadPDF(id)
    } catch (error) {
      alert('Failed to download PDF')
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading bills...</p>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Bills</h1>
            <p className="text-muted-foreground mt-1">
              Manage all your bills in one place
            </p>
          </div>
          <Link to="/bills/new">
            <Button size="lg">
              <Plus className="h-5 w-5 mr-2" />
              Create Bill
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by bill number or client name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filterStatus === 'all' ? 'default' : 'outline'}
                  onClick={() => setFilterStatus('all')}
                >
                  All
                </Button>
                <Button
                  variant={filterStatus === 'paid' ? 'default' : 'outline'}
                  onClick={() => setFilterStatus('paid')}
                >
                  Paid
                </Button>
                <Button
                  variant={filterStatus === 'pending' ? 'default' : 'outline'}
                  onClick={() => setFilterStatus('pending')}
                >
                  Pending
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bills List */}
        <Card>
          <CardContent className="p-0">
            {filteredBills.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  {searchTerm || filterStatus !== 'all'
                    ? 'No bills found matching your criteria'
                    : 'No bills yet'}
                </p>
                {!searchTerm && filterStatus === 'all' && (
                  <Link to="/bills/new">
                    <Button className="mt-4">Create Your First Bill</Button>
                  </Link>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr className="border-b">
                      <th className="text-left py-3 px-6 font-medium text-sm text-muted-foreground">
                        Bill Number
                      </th>
                      <th className="text-left py-3 px-6 font-medium text-sm text-muted-foreground">
                        Client
                      </th>
                      <th className="text-left py-3 px-6 font-medium text-sm text-muted-foreground">
                        Date
                      </th>
                      <th className="text-left py-3 px-6 font-medium text-sm text-muted-foreground">
                        Amount
                      </th>
                      <th className="text-left py-3 px-6 font-medium text-sm text-muted-foreground">
                        Status
                      </th>
                      <th className="text-right py-3 px-6 font-medium text-sm text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBills.map((bill) => (
                      <tr key={bill.id} className="border-b hover:bg-gray-50">
                        <td className="py-4 px-6">
                          <Link
                            to={`/bills/${bill.id}`}
                            className="text-primary hover:underline font-medium"
                          >
                            {bill.billNumber}
                          </Link>
                        </td>
                        <td className="py-4 px-6">{bill.client?.name}</td>
                        <td className="py-4 px-6 text-sm text-muted-foreground">
                          {formatDate(bill.date)}
                        </td>
                        <td className="py-4 px-6 font-medium">
                          {formatCurrency(bill.total)}
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              bill.status === 'paid'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-orange-100 text-orange-800'
                            }`}
                          >
                            {bill.status}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex justify-end gap-2">
                            <Link to={`/bills/${bill.id}`}>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDownload(bill.id)}
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(bill.id)}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
