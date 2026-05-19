import type { Category } from '@/types/entities'
import { apiRequest } from './http'

const base = '/api/categories'

export function listCategories(): Promise<Category[]> {
  return apiRequest<Category[]>(base)
}
