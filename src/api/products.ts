import type { Product } from '@/types/entities'
import { apiRequest } from './http'

const base = '/api/products'

export function listProducts(): Promise<Product[]> {
  return apiRequest<Product[]>(base)
}

export function createProduct(payload: Omit<Product, 'id'>): Promise<Product> {
  return apiRequest<Product>(base, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateProduct(id: number, payload: Omit<Product, 'id'>): Promise<Product> {
  return apiRequest<Product>(`${base}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function deleteProduct(id: number): Promise<void> {
  return apiRequest<void>(`${base}/${id}`, { method: 'DELETE' })
}
