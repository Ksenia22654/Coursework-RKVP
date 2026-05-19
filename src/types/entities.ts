export type Id = number

export type Supplier = {
  id: Id
  name: string
  country: string
  email: string
  phone: string
  rating: number
}

export type Category = {
  id: Id
  name: string
}

export type Product = {
  id: Id
  sku: string
  name: string
  categoryId: Id
  unit: string
  price: number
  stock: number
  supplierId: Id
  active: boolean
}

export type DeliveryItem = {
  productId: Id
  qty: number
  purchasePrice: number
}

export type DeliveryStatus = 'planned' | 'received' | 'canceled'

export type Delivery = {
  id: Id
  supplierId: Id
  date: string
  status: DeliveryStatus
  items: DeliveryItem[]
}
