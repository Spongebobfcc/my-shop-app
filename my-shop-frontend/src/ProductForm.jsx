import { useState, useEffect } from 'react'
import { useAdmin } from './AdminContext'

const API_URL = import.meta.env.DEV
  ? 'http://localhost:5000/api/products'
  : 'https://my-shop-kllee4kbb-spongebobfcc.vercel.app/api/products'

export default function ProductForm({ product, onSaved, onCancel }) {
  const { isAdmin } = useAdmin()
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')
  const [msg, setMsg] = useState('')
  const [saving, setSaving] = useState(false)

useEffect(() => {
  if (product) {
    setName(product.name || '')
    setPrice(product.price != null ? String(product.price) : '')
    setQuantity(product.quantity != null ? String(product.quantity) : '')
  } else {
    setName('')
    setPrice('')
    setQuantity('')
  }
}, [product])

  if (!isAdmin) return <div style={{ textAlign: 'center', fontSize: 13 }}>🔒 Admin only</div>

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isAdmin) { setMsg('🔒 Admin only'); return; }
    if (Number(price) <= 0 || Number(quantity) < 0) { setMsg('❌ Price and quantity must be positive'); return; }
    setSaving(true); setMsg('')
    try {
      const url = product ? `${API_URL}/${product._id}` : API_URL
      const method = product ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price: Number(price), quantity: Number(quantity) })
      })
      if (!res.ok) throw new Error('Failed')
      setMsg(product ? '✅ Product updated!' : '✅ Product added!')
      setTimeout(() => { if (onSaved) onSaved() }, 800)
    } catch {
      setMsg('❌ Failed to save. Check API.')
    }
    setSaving(false)
  }

  const input = { width: '100%', padding: '12px', borderRadius: 10, border: '1px solid #e8f0e9', fontSize: 14, boxSizing: 'border-box' }

  return (
    <form onSubmit={handleSubmit}>
      <h3 style={{ margin: '0 0 16px' }}>{product ? 'Edit Product' : 'Add New Product'}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input style={input} value={name} onChange={e => setName(e.target.value)} placeholder="Product name e.g. Mango" required />
        <input style={input} type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="Price e.g. 650" required />
        <input style={input} type="number" value={quantity} onChange={e => setQuantity(e.target.value)} placeholder="Quantity e.g. 10" required />
        <button type="submit" disabled={saving} style={{ padding: '12px', background: '#0a7', color: 'white', border: 'none', borderRadius: 100, fontWeight: 700, cursor: 'pointer' }}>{saving ? 'Saving...' : product ? 'Update Product' : 'Save Product'}</button>
        <button type="button" onClick={onCancel} style={{ padding: '12px', background: 'white', border: '1px solid #e8f0e9', borderRadius: 100, cursor: 'pointer' }}>Cancel</button>
        {msg && <div style={{ fontSize: 13, textAlign: 'center' }}>{msg}</div>}
      </div>
    </form>
  )
}
