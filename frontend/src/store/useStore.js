import { create } from 'zustand'
import api from '../lib/api'

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password })
    const { token, user } = response.data
    localStorage.setItem('token', token)
    set({ user, token, isAuthenticated: true })
    return response.data
  },
  
  register: async (name, email, password) => {
    const response = await api.post('/auth/register', { name, email, password })
    const { token, user } = response.data
    localStorage.setItem('token', token)
    set({ user, token, isAuthenticated: true })
    return response.data
  },
  
  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null, isAuthenticated: false })
  },
  
  fetchUser: async () => {
    try {
      const response = await api.get('/auth/me')
      set({ user: response.data })
    } catch (error) {
      set({ user: null, token: null, isAuthenticated: false })
      localStorage.removeItem('token')
    }
  },
}))

export const useBillStore = create((set, get) => ({
  bills: [],
  currentBill: null,
  loading: false,
  
  fetchBills: async () => {
    set({ loading: true })
    try {
      const response = await api.get('/bills')
      set({ bills: response.data, loading: false })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },
  
  fetchBill: async (id) => {
    set({ loading: true })
    try {
      const response = await api.get(`/bills/${id}`)
      set({ currentBill: response.data, loading: false })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },
  
  createBill: async (billData) => {
    const response = await api.post('/bills', billData)
    set({ bills: [...get().bills, response.data] })
    return response.data
  },
  
  updateBill: async (id, billData) => {
    const response = await api.put(`/bills/${id}`, billData)
    set({
      bills: get().bills.map((b) => (b.id === id ? response.data : b)),
      currentBill: response.data,
    })
    return response.data
  },
  
  deleteBill: async (id) => {
    await api.delete(`/bills/${id}`)
    set({ bills: get().bills.filter((b) => b.id !== id) })
  },
  
  downloadPDF: async (id) => {
    const response = await api.get(`/bills/${id}/pdf`, {
      responseType: 'blob',
    })
    const url = window.URL.createObjectURL(new Blob([response.data]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `bill-${id}.pdf`)
    document.body.appendChild(link)
    link.click()
    link.remove()
  },
}))

export const useClientStore = create((set, get) => ({
  clients: [],
  loading: false,
  
  fetchClients: async () => {
    set({ loading: true })
    try {
      const response = await api.get('/clients')
      set({ clients: response.data, loading: false })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },
  
  createClient: async (clientData) => {
    const response = await api.post('/clients', clientData)
    set({ clients: [...get().clients, response.data] })
    return response.data
  },
  
  updateClient: async (id, clientData) => {
    const response = await api.put(`/clients/${id}`, clientData)
    set({
      clients: get().clients.map((c) => (c.id === id ? response.data : c)),
    })
    return response.data
  },
  
  deleteClient: async (id) => {
    await api.delete(`/clients/${id}`)
    set({ clients: get().clients.filter((c) => c.id !== id) })
  },
}))

export const useItemStore = create((set, get) => ({
  items: [],
  loading: false,
  
  fetchItems: async () => {
    set({ loading: true })
    try {
      const response = await api.get('/items')
      set({ items: response.data, loading: false })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },
  
  createItem: async (itemData) => {
    const response = await api.post('/items', itemData)
    set({ items: [...get().items, response.data] })
    return response.data
  },
  
  updateItem: async (id, itemData) => {
    const response = await api.put(`/items/${id}`, itemData)
    set({
      items: get().items.map((i) => (i.id === id ? response.data : i)),
    })
    return response.data
  },
  
  deleteItem: async (id) => {
    await api.delete(`/items/${id}`)
    set({ items: get().items.filter((i) => i.id !== id) })
  },
}))
