import type { Delivery } from '@/types/entities'
import { apiRequest } from './http'

const base = '/api/deliveries'

export function listDeliveries(): Promise<Delivery[]> {
  return apiRequest<Delivery[]>(base)
}

export function createDelivery(payload: Omit<Delivery, 'id'>): Promise<Delivery> {
  return apiRequest<Delivery>(base, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateDelivery(id: number, payload: Omit<Delivery, 'id'>): Promise<Delivery> {
  return apiRequest<Delivery>(`${base}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function deleteDelivery(id: number): Promise<void> {
  return apiRequest<void>(`${base}/${id}`, { method: 'DELETE' })
}
