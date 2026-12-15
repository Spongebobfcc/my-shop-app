import { useState, useEffect } from 'react'
import { useAdmin } from './AdminContext.jsx'
import ProductForm from './ProductForm.jsx'

const API_URL = import.meta.env.DEV
  ? 'http://localhost:5000/api/products'
  : 'https://my-shop-kllee4kbb-spongebobfcc.vercel.app/api/products'

function getIcon(name = "") {
  const n = name.toLowerCase()
  if (n.includes("laptop") || n.includes("hp") || n.includes("thinkpad") || n.includes("macbook")) return "💻"
  if (n.includes("watch")) return "⌚"
  if (n.includes("tv")) return "📺"
  if (n.includes("phone")) return "📱"
  return "📦"
}

export default function ProductList({onEdit, onAdd, onChange}) {
  const { isAdmin } = useAdmin()
  const [products, setProducts] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const res = await fetch(API_URL)
      const data = await res.json()
      setProducts(Array.isArray(data) ? data : data.products || [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProducts() }, [])

  const handleDelete = async (id) => {
    if(!confirm("Delete this product?")) return
    await fetch(`${API_URL}/${id}`, { 
      method: 'DELETE',
      headers: { 'x-admin-key': localStorage.getItem('adminKey') || '' }
    })
    fetchProducts()
  }

  const openAdd = () => {
   if(!isAdmin) {setShowLogin(true); return;}
   setEditProduct(null)
   setShowForm(true)
   setShowProducts(true)

  }

const openEdit = (p) => {
  setEditProduct(p)
  setShowForm(true)
  setShowProducts(true)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

  if(loading) return <div style={{padding: 20}}>Loading products...</div>

  return (
<div>
      {isAdmin && ( 
          <button
            onClick= {onAdd} style={{ background: 'black', color: 'white', padding: '10px 16px', borderRadius: 8 }}>
            + Add Product
          </button>
        
      )}

      {showForm && (
           <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 999, display: 'grid', placeItems: 'center' }}>
             <div style={{ background: 'white', padding: 20, borderRadius: 12, width: '90%', maxWidth: 400 }}>
            <ProductForm
              product={editProduct}
              onClose={() => { setShowForm(false); fetchProducts() }}
            />
            <button onClick={() => setShowForm(false)} style={{ marginTop: 10 }}>Cancel</button>
          </div>
        </div>
      )}


      {products.length === 0 ? (
        <div style={{textAlign:'center', padding: 40, color: '#888'}}>No products yet. {isAdmin ? 'Add one!' : 'Check back later.'}</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px,1fr))', gap: 16 }}>
          {products.map(p => (
            <div key={p._id} style={{ border: '1px solid #e8f0e9', borderRadius: 14, padding: 16 }}>
              <div style={{ fontSize: 36 }}>{getIcon(p.name)}</div>
              <div style={{ fontWeight: 800, marginTop: 8 }}>{p.name}</div>
              <div style={{ color: '#0a7', fontWeight: 700 }}>Ksh {p.price}</div>
              <div style={{ fontSize: 12, color: '#888' }}>Stock: {p.quantity ?? 0} in stock</div>

              {isAdmin && (
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <button onClick={() => openEdit(p)} style={{ flex: 1, background: '#0a7', color: 'white', border: 0, borderRadius: 8, padding: '8px', cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => handleDelete(p._id)} style={{ flex: 1, background: '#d33', color: 'white', border: 0, borderRadius: 8, padding: '8px', cursor: 'pointer' }}>Del</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showForm && isAdmin && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 100
        }}>
          <div style={{ background: 'white', borderRadius: 16, padding: 24, width: '90%', maxWidth: 400, position: 'relative' }}>
            <button onClick={() => setShowForm(false)} style={{ position: 'absolute', top: 12, right: 12, border: 0, background: '#eee', borderRadius: '50%', width: 28, height: 28, cursor: 'pointer' }}>✕</button>
            <ProductForm 
              product={editProduct} 
              onClose={() => { setShowForm(false); fetchProducts() }} 
            />
          </div>
        </div>
      )}
    </div>
  )
}


