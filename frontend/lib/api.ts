import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Products API
export const getProducts = async () => {
  const response = await api.get('/api/products/')
  return response.data
}

export const getProduct = async (productId: string) => {
  const response = await api.get(`/api/products/${productId}`)
  return response.data
}

export const getProductPatina = async (productId: string) => {
  const response = await api.get(`/api/products/${productId}/patina`)
  return response.data
}

// Leather Types API
export const getLeatherTypes = async () => {
  const response = await api.get('/api/leather/types')
  return response.data
}

export const getLeatherType = async (name: string) => {
  const response = await api.get(`/api/leather/types/${name}`)
  return response.data
}

export const compareLeatherTypes = async (types: string[]) => {
  const response = await api.get(`/api/leather/compare?types=${types.join(',')}`)
  return response.data
}

// Care API
export const getCities = async () => {
  const response = await api.get('/api/care/cities')
  return response.data
}

export const createCarePlan = async (city: string, productId: string) => {
  const response = await api.post('/api/care/plan', { city, product_id: productId })
  return response.data
}

export const askQuestion = async (question: string, context?: string) => {
  const response = await api.post('/api/care/ask', { question, context })
  return response.data
}

// Analytics API
export const getAnalyticsOverview = async () => {
  const response = await api.get('/api/analytics/overview')
  return response.data
}

export const getPatinaInterest = async () => {
  const response = await api.get('/api/analytics/patina-interest')
  return response.data
}

export const getCareEngagement = async () => {
  const response = await api.get('/api/analytics/care-engagement')
  return response.data
}

export const getUGCMetrics = async () => {
  const response = await api.get('/api/analytics/ugc-potential')
  return response.data
}

export default api
