import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { createPoolFromEnv } from './db.js'

const app = express()
const pool = createPoolFromEnv()

app.use(cors())
app.use(express.json({ limit: '1mb' }))

function toNumber(v) {
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

function mapSupplier(row) {
  return {
    id: row.supplier_id,
    name: row.name,
    country: row.country,
    email: row.email,
    phone: row.phone,
    rating: Number(row.rating ?? 0),
  }
}

function mapCategory(row) {
  return {
    id: row.category_id,
    name: row.name,
  }
}

function mapProduct(row) {
  return {
    id: row.product_id,
    sku: row.sku,
    name: row.name,
    categoryId: row.category_id,
    unit: row.unit,
    price: Number(row.price ?? 0),
    stock: Number(row.stock_qty ?? 0),
    supplierId: row.supplier_id,
    active: Boolean(row.is_active),
  }
}

function mapDelivery(row, items) {
  return {
    id: row.delivery_id,
    supplierId: row.supplier_id,
    date: String(row.delivery_date),
    status: row.status,
    items,
  }
}

function httpError(res, status, message) {
  return res.status(status).json({ message })
}

// Health
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok')
    res.json({ ok: true, db: rows?.[0]?.ok === 1 })
  } catch (e) {
    res.status(500).json({ ok: false, message: e?.message ?? 'DB error' })
  }
})

// =====================
// Suppliers CRUD
// =====================
app.get('/api/suppliers', async (req, res) => {
  const [rows] = await pool.query('SELECT supplier_id, name, country, email, phone, rating FROM suppliers ORDER BY supplier_id')
  res.json(rows.map(mapSupplier))
})

app.post('/api/suppliers', async (req, res) => {
  const { name, country, email = null, phone = null, rating = 0 } = req.body ?? {}
  if (!name || !country) return httpError(res, 400, 'name and country are required')

  const [r] = await pool.execute(
    'INSERT INTO suppliers(name, country, email, phone, rating) VALUES (?, ?, ?, ?, ?)',
    [String(name), String(country), email ? String(email) : null, phone ? String(phone) : null, Number(rating) || 0],
  )

  const id = r.insertId
  const [rows] = await pool.execute(
    'SELECT supplier_id, name, country, email, phone, rating FROM suppliers WHERE supplier_id = ?',
    [id],
  )

  res.status(201).json(mapSupplier(rows[0]))
})

app.put('/api/suppliers/:id', async (req, res) => {
  const id = toNumber(req.params.id)
  if (!id) return httpError(res, 400, 'invalid id')

  const { name, country, email = null, phone = null, rating = 0 } = req.body ?? {}
  if (!name || !country) return httpError(res, 400, 'name and country are required')

  await pool.execute(
    'UPDATE suppliers SET name = ?, country = ?, email = ?, phone = ?, rating = ? WHERE supplier_id = ?',
    [String(name), String(country), email ? String(email) : null, phone ? String(phone) : null, Number(rating) || 0, id],
  )

  const [rows] = await pool.execute(
    'SELECT supplier_id, name, country, email, phone, rating FROM suppliers WHERE supplier_id = ?',
    [id],
  )

  if (rows.length === 0) return httpError(res, 404, 'supplier not found')
  res.json(mapSupplier(rows[0]))
})

app.delete('/api/suppliers/:id', async (req, res) => {
  const id = toNumber(req.params.id)
  if (!id) return httpError(res, 400, 'invalid id')

  const [r] = await pool.execute('DELETE FROM suppliers WHERE supplier_id = ?', [id])
  if (r.affectedRows === 0) return httpError(res, 404, 'supplier not found')
  res.status(204).end()
})

// =====================
// Categories (read-only for now)
// =====================
app.get('/api/categories', async (req, res) => {
  const [rows] = await pool.query('SELECT category_id, name FROM categories ORDER BY category_id')
  res.json(rows.map(mapCategory))
})

// =====================
// Products CRUD
// =====================
app.get('/api/products', async (req, res) => {
  const [rows] = await pool.query(
    'SELECT product_id, sku, name, category_id, unit, price, stock_qty, supplier_id, is_active FROM products ORDER BY product_id',
  )
  res.json(rows.map(mapProduct))
})

app.post('/api/products', async (req, res) => {
  const {
    sku,
    name,
    categoryId,
    unit = 'шт',
    price = 0,
    stock = 0,
    supplierId,
    active = true,
  } = req.body ?? {}

  if (!sku || !name) return httpError(res, 400, 'sku and name are required')
  if (!Number.isInteger(categoryId) || categoryId <= 0) return httpError(res, 400, 'categoryId must be positive integer')
  if (!Number.isInteger(supplierId) || supplierId <= 0) return httpError(res, 400, 'supplierId must be positive integer')

  const [r] = await pool.execute(
    `INSERT INTO products(sku, name, category_id, supplier_id, unit, price, stock_qty, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      String(sku),
      String(name),
      Number(categoryId),
      Number(supplierId),
      String(unit),
      Number(price) || 0,
      Number(stock) || 0,
      active ? 1 : 0,
    ],
  )

  const id = r.insertId
  const [rows] = await pool.execute(
    'SELECT product_id, sku, name, category_id, unit, price, stock_qty, supplier_id, is_active FROM products WHERE product_id = ?',
    [id],
  )

  res.status(201).json(mapProduct(rows[0]))
})

app.put('/api/products/:id', async (req, res) => {
  const id = toNumber(req.params.id)
  if (!id) return httpError(res, 400, 'invalid id')

  const {
    sku,
    name,
    categoryId,
    unit = 'шт',
    price = 0,
    stock = 0,
    supplierId,
    active = true,
  } = req.body ?? {}

  if (!sku || !name) return httpError(res, 400, 'sku and name are required')
  if (!Number.isInteger(categoryId) || categoryId <= 0) return httpError(res, 400, 'categoryId must be positive integer')
  if (!Number.isInteger(supplierId) || supplierId <= 0) return httpError(res, 400, 'supplierId must be positive integer')

  await pool.execute(
    `UPDATE products
     SET sku = ?, name = ?, category_id = ?, supplier_id = ?, unit = ?, price = ?, stock_qty = ?, is_active = ?
     WHERE product_id = ?`,
    [
      String(sku),
      String(name),
      Number(categoryId),
      Number(supplierId),
      String(unit),
      Number(price) || 0,
      Number(stock) || 0,
      active ? 1 : 0,
      id,
    ],
  )

  const [rows] = await pool.execute(
    'SELECT product_id, sku, name, category_id, unit, price, stock_qty, supplier_id, is_active FROM products WHERE product_id = ?',
    [id],
  )

  if (rows.length === 0) return httpError(res, 404, 'product not found')
  res.json(mapProduct(rows[0]))
})

app.delete('/api/products/:id', async (req, res) => {
  const id = toNumber(req.params.id)
  if (!id) return httpError(res, 400, 'invalid id')

  const [r] = await pool.execute('DELETE FROM products WHERE product_id = ?', [id])
  if (r.affectedRows === 0) return httpError(res, 404, 'product not found')
  res.status(204).end()
})

// =====================
// Deliveries CRUD (nested items)
// =====================
app.get('/api/deliveries', async (req, res) => {
  const [deliveries] = await pool.query(
    'SELECT delivery_id, supplier_id, delivery_date, status FROM deliveries ORDER BY delivery_id',
  )

  if (deliveries.length === 0) return res.json([])

  const ids = deliveries.map((d) => d.delivery_id)
  const placeholders = ids.map(() => '?').join(',')

  const [items] = await pool.query(
    `SELECT delivery_id, product_id, qty, purchase_price
     FROM delivery_items
     WHERE delivery_id IN (${placeholders})
     ORDER BY delivery_id, product_id`,
    ids,
  )

  const itemsByDelivery = new Map()
  for (const it of items) {
    const arr = itemsByDelivery.get(it.delivery_id) ?? []
    arr.push({
      productId: it.product_id,
      qty: Number(it.qty),
      purchasePrice: Number(it.purchase_price ?? 0),
    })
    itemsByDelivery.set(it.delivery_id, arr)
  }

  res.json(deliveries.map((d) => mapDelivery(d, itemsByDelivery.get(d.delivery_id) ?? [])))
})

app.post('/api/deliveries', async (req, res) => {
  const { supplierId, date, status = 'planned', items = [] } = req.body ?? {}
  if (!Number.isInteger(supplierId) || supplierId <= 0) return httpError(res, 400, 'supplierId must be positive integer')
  if (!date) return httpError(res, 400, 'date is required')

  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()

    const [r] = await conn.execute(
      'INSERT INTO deliveries(supplier_id, delivery_date, status) VALUES (?, ?, ?)',
      [Number(supplierId), String(date), String(status)],
    )

    const deliveryId = r.insertId

    if (Array.isArray(items)) {
      for (const it of items) {
        const productId = it?.productId
        const qty = it?.qty
        const purchasePrice = it?.purchasePrice

        if (!Number.isInteger(productId) || productId <= 0) throw new Error('Invalid productId in items')
        if (!Number.isInteger(qty) || qty <= 0) throw new Error('Invalid qty in items')

        await conn.execute(
          'INSERT INTO delivery_items(delivery_id, product_id, qty, purchase_price) VALUES (?, ?, ?, ?)',
          [deliveryId, productId, qty, Number(purchasePrice) || 0],
        )
      }
    }

    await conn.commit()

    res.status(201).json({
      id: deliveryId,
      supplierId: Number(supplierId),
      date: String(date),
      status: String(status),
      items: (items ?? []).map((it) => ({
        productId: Number(it.productId),
        qty: Number(it.qty),
        purchasePrice: Number(it.purchasePrice ?? 0),
      })),
    })
  } catch (e) {
    await conn.rollback()
    httpError(res, 400, e?.message ?? 'Invalid payload')
  } finally {
    conn.release()
  }
})

app.put('/api/deliveries/:id', async (req, res) => {
  const id = toNumber(req.params.id)
  if (!id) return httpError(res, 400, 'invalid id')

  const { supplierId, date, status = 'planned', items = [] } = req.body ?? {}
  if (!Number.isInteger(supplierId) || supplierId <= 0) return httpError(res, 400, 'supplierId must be positive integer')
  if (!date) return httpError(res, 400, 'date is required')

  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()

    const [rUpdate] = await conn.execute(
      'UPDATE deliveries SET supplier_id = ?, delivery_date = ?, status = ? WHERE delivery_id = ?',
      [Number(supplierId), String(date), String(status), id],
    )

    if (rUpdate.affectedRows === 0) {
      await conn.rollback()
      return httpError(res, 404, 'delivery not found')
    }

    await conn.execute('DELETE FROM delivery_items WHERE delivery_id = ?', [id])

    if (Array.isArray(items)) {
      for (const it of items) {
        const productId = it?.productId
        const qty = it?.qty
        const purchasePrice = it?.purchasePrice

        if (!Number.isInteger(productId) || productId <= 0) throw new Error('Invalid productId in items')
        if (!Number.isInteger(qty) || qty <= 0) throw new Error('Invalid qty in items')

        await conn.execute(
          'INSERT INTO delivery_items(delivery_id, product_id, qty, purchase_price) VALUES (?, ?, ?, ?)',
          [id, productId, qty, Number(purchasePrice) || 0],
        )
      }
    }

    await conn.commit()

    res.json({
      id,
      supplierId: Number(supplierId),
      date: String(date),
      status: String(status),
      items: (items ?? []).map((it) => ({
        productId: Number(it.productId),
        qty: Number(it.qty),
        purchasePrice: Number(it.purchasePrice ?? 0),
      })),
    })
  } catch (e) {
    await conn.rollback()
    httpError(res, 400, e?.message ?? 'Invalid payload')
  } finally {
    conn.release()
  }
})

app.delete('/api/deliveries/:id', async (req, res) => {
  const id = toNumber(req.params.id)
  if (!id) return httpError(res, 400, 'invalid id')

  const [r] = await pool.execute('DELETE FROM deliveries WHERE delivery_id = ?', [id])
  if (r.affectedRows === 0) return httpError(res, 404, 'delivery not found')
  res.status(204).end()
})

const port = Number(process.env.PORT ?? 5174)
app.listen(port, '0.0.0.0', () => {
  // eslint-disable-next-line no-console
  console.log(`API server listening on http://127.0.0.1:${port}`)
})
