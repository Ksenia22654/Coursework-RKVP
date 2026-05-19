import type { Supplier } from '@/types/entities'
import { apiRequest } from './http'

const base = '/api/suppliers'

export function listSuppliers(): Promise<Supplier[]> {
  return apiRequest<Supplier[]>(base)
}

export function createSupplier(payload: Omit<Supplier, 'id'>): Promise<Supplier> {
  return apiRequest<Supplier>(base, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateSupplier(id: number, payload: Omit<Supplier, 'id'>): Promise<Supplier> {
  return apiRequest<Supplier>(`${base}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function deleteSupplier(id: number): Promise<void> {
  return apiRequest<void>(`${base}/${id}`, { method: 'DELETE' })
}
