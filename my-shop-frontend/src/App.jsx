import { useState } from 'react'
import ProductList from './ProductList'
import ProductForm from './ProductForm'
import { AdminProvider, useAdmin } from './AdminContext'

function Shop() {
  const { isAdmin, login, logout } = useAdmin()
  const [showProducts, setShowProducts] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [showLogin, setShowLogin] = useState(false)
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    if (login(password)) {
      setShowLogin(false)
      setPassword('')
      setLoginError('')
      setShowProducts(true)
    } else {
      setLoginError('Wrong password')
    }
  }

  const openAdd = () => {
    if (!isAdmin) { setShowLogin(true); return; }
    setEditingProduct(null)
    setShowForm(true)
    setShowProducts(true)
  }

const openEdit = (product) => {
  console.log('Edit clicked:', product, 'isAdmin:', isAdmin)
  if (!isAdmin) { alert('Please login as admin first'); return; }
  if (!product) { alert('No product to edit'); return; }
  setEditingProduct(product)
  setShowForm(true)
  setShowProducts(true)
  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50)
}

function Stars({ rating }) {
  return (
    <span className="stars">
      {"★".repeat(rating)}
      {"☆".repeat(5 - rating)}
    </span>
  );
}

  return (
    <div style={{ minHeight: '100vh', minWidth: '100vw', backgroundImage: "url('/images/background-main.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', backgroundRepeat: 'no-repeat', fontFamily: "'Nunito', 'Segoe UI', sans-serif", color: '#1a2e22' }}>
      <header style={{ background: 'orange', borderBottom: '1px solid #e8f0e9', position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.1)', borderRadius: 10 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 28 }}>🌴</span>
            <div style={{color: 'green'}}>
              <div style={{ margin: 0, fontSize: 32, fontWeight: 900 }}>Mare Tropical</div>
              <div style={{ margin: 0, fontSize: 11, fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>SHOP • LIVE • MOMBASA</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {isAdmin ? (
              <>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#0a7', background: '#e6f9f0', padding: '6px 12px', borderRadius: 20 }}>● ADMIN</span>
                <button onClick={logout} style={{ fontSize: 12, padding: '6px 12px', borderRadius: 20, border: '1px solid #e8f0e9', background: 'white', cursor: 'pointer' }}>Logout</button>
              </>
            ) : (
              <button onClick={() => setShowLogin(!showLogin)} style={{ fontSize: 12, fontWeight: 700, padding: '6px 12px', borderRadius: 20, border: '2px solid #e8f0e9', background: 'white', cursor: 'pointer' }}>Admin Login</button>
            )}
          </div>
        </div>

        {showLogin && !isAdmin && (
          <form onSubmit={handleLogin} style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px 14px', display: 'flex', gap: 8 }}>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Admin password" style={{ padding: '8px 12px', borderRadius: 20, border: '1px solid #e8f0e9', flex: 1 }} />
            <button type="submit" style={{ padding: '8px 16px', borderRadius: 20, background: '#0a7', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer' }}>Login</button>
            {loginError && <span style={{ color: 'red', fontSize: 12, alignSelf: 'center' }}>{loginError}</span>}
          </form>
        )}
      </header>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ backgroundImage: "url('/images/hero-header1.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', textAlign: 'center', maxWidth: '100%', borderRadius: '50px 0 45px 0', padding: '50px auto auto auto', margin: '0 auto 40px' }}>
          <h1 style={{ fontFamily: "'Poppins', sans-serif", fontSize: 36, color: 'green', fontStyle: 'italic', fontWeight: 900, lineHeight: 1.1, margin: '0 0 12px' }}>Fresh picks from the Coast.</h1>
          <p style={{ color: 'yellow', fontSize: 21, fontWeight: 900, lineHeight: 1.6, margin: '0 0 24px' }}>Taste the Tropics • Feel the Difference</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setShowProducts(!showProducts)} style={{ padding: '14px 28px', background: showProducts ? '#ff008302' : '#0a7', color: 'white', border: 'none', borderRadius: 100, cursor: 'pointer', fontSize: 14, fontWeight: 700 }}>{showProducts ? '✕ Hide Inventory' : '→ Show Inventory'}</button>

          </div>
          {!isAdmin && <p style={{ fontSize: 12, color: '#9ab0a3', marginTop: 12 }}>Browsing as client — read only. Admins can login to manage products.</p>}
        </div>
       

       {/* ===== LANDING PAGE CONTENT ===== */}
{!showProducts && !showForm && (
  <div style={{ maxWidth: 1200, margin: '0 auto', padding: 20 }}>

       {/* BEST SELLERS - LIKE THE IMAGE */}
 <div style={{ background: 'beige', padding: '16px 26px', marginTop: 15, maxWidth: '100%' }}>
  <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 950, fontSize: 35, color: '#0a7a42', margin: '0 0 12px' }}>🔥 Best Sellers Today !</h2>
       
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>

  {/* CARD 1 - Mango Tango Smoothie */}
<div style={{ background: 'beige', borderRadius: 16, padding: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
  <div style={{ borderRadius: 12, overflow: 'hidden', height: 180, background: '#f5f0e8' }}>
    <img src="/images/card-mango.jpg" alt="Mango Tango Smoothie" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
  <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: 18, marginTop: 10, color: '#1a2e1a' }}>
    Mango Tango Smoothie
  </div>
  <div style={{ fontSize: 13, color: '#333', marginTop: 2 }}>
    Fresh mango, lime & passionfruit • 500ml
  </div>
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, gap: 10 }}>
    <span style={{ fontWeight: 800, fontSize: 17, color: '#0a7a42' }}>Ksh 350</span>
    <button
      onClick={() => addToCart({ id: 1, name: 'Mango Tango Smoothie', price: 350 })}
      style={{ background: '#0a7a42', color: 'white', border: 'none', padding: '10px 18px', borderRadius: 25, fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, flex: 1, justifyContent: 'center', maxWidth: 190 }}
    >
      Add to Cart 🛒
    </button>
  </div>
</div>

{/* CARD 2 - Coastal Coconut Bliss */}
<div style={{ background: 'beige', borderRadius: 16, padding: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
  <div style={{ borderRadius: 12, overflow: 'hidden', height: 180, background: '#f5f0e8' }}>
    <img src="/images/card-coconut.jpg" alt="Coastal Coconut Bliss" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
  <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: 18, marginTop: 10, color: '#1a2e1a' }}>
    Coastal Coconut Bliss
  </div>
  <div style={{ fontSize: 13, color: '#333', marginTop: 2 }}>
    Coconut, pineapple & lime • 500ml
  </div>
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, gap: 10 }}>
    <span style={{ fontWeight: 800, fontSize: 17, color: '#0a7a42' }}>Ksh 300</span>
    <button
      onClick={() => addToCart({ id: 2, name: 'Coastal Coconut Bliss', price: 300 })}
      style={{ background: '#0a7a42', color: 'white', border: 'none', padding: '10px 18px', borderRadius: 25, fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, flex: 1, justifyContent: 'center', maxWidth: 190 }}
    >
      Add to Cart 🛒
    </button>
  </div>
</div>

{/* CARD 3 - Passion Power Juice */}
<div style={{ background: 'beige', borderRadius: 16, padding: 10,  boxShadow: '0 4px 12px rgba(10, 122, 66, 0.06)'}}>
  <div style={{ borderRadius: 12, overflow: 'hidden', height: 180, background: '#f5f0e8' }}>
    <img src="/images/card-passion.jpg" alt="Passion Power Juice" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
  <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: 18, marginTop: 10, color: '#1a2e1a' }}>
    Passion Power Juice
  </div>
  <div style={{ fontSize: 13, color: '#333', marginTop: 2 }}>
    Passionfruit, orange & ginger • 500ml
  </div>
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, gap: 10 }}>
    <span style={{ fontWeight: 800, fontSize: 17, color: '#0a7a42' }}>Ksh 250</span>
    <button
      onClick={() => addToCart({ id: 3, name: 'Passion Power Juice', price: 250 })}
      style={{ background: '#0a7a42', color: 'white', border: 'none', padding: '10px 18px', borderRadius: 25, fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, flex: 1, justifyContent: 'center', maxWidth: 190 }}
    >
      Add to Cart 🛒
    </button>
  </div>
</div>

{/* CARD 4 - Creamy Avocado Smoothie */}
<div style={{ background: 'beige', borderRadius: 16, padding: 10, boxShadow: '0 4px 12px rgba(10, 122, 66, 0.06)' }}>
  <div style={{ borderRadius: 12, overflow: 'hidden', height: 180, background: '#f5f0e8' }}>
    <img src="/images/card-avocado.jpg" alt="Creamy Avocado Smoothie" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
  <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: 18, marginTop: 10, color: '#1a2e1a' }}>
    Creamy Avocado Smoothie
  </div>
  <div style={{ fontSize: 13, color: '#333', marginTop: 2 }}>
    Avocado, banana & honey • 500ml
  </div>
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, gap: 10 }}>
    <span style={{ fontWeight: 800, fontSize: 17, color: '#0a7a42' }}>Ksh 320</span>
    <button
      onClick={() => addToCart({ id: 4, name: 'Creamy Avocado Smoothie', price: 320 })}
      style={{ background: '#0a7a42', color: 'white', border: 'none', padding: '10px 18px', borderRadius: 25, fontWeight: 700, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, flex: 1, justifyContent: 'center', maxWidth: 190 }}
    >
      Add to Cart 🛒
    </button>
  </div>
</div>
 
    <aside style={{
      background: 'var(--card-bg)', 
      borderRadius: '16px', 
      padding: '20px', 
      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', 
      height: 'fit-content', 
    }}>
      <h2>Current Order</h2>
      <div style={{display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      marginBottom: '12px', 
      borderBottom: '1px', 
      borderTop: '#eee', 
      paddingBottom: '8px' }}>
        <span>1x Tropical Mango Dream</span>
        <strong>$6.50</strong>
      </div>
      <div style={{display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '12px',
      borderBottom: '1px',
      borderTop: '#eee',
      paddingBottom: '8px'}}>
        <span>1x Super Acai Bowl</span>
        <strong>$8.99</strong>
      </div>
      <hr style={{border: '0.5px solid #eee', margin: '16px 0'}}/>
      <div style={{display: 'flex',  justifyContent: 'space-between',  fontSize: '1.2rem'}}>
        <strong>Total:</strong>
        <strong>$15.49</strong>
      </div>
      <button style={{
      background: 'orange', 
      color: 'white', 
      border: 'none', 
      padding: '8px 16px',
      borderRadius: '20px',
      cursor: 'pointer', 
      fontWeight: 600, 
      width: '100%', 
      marginTop: '8px', 
      marginTop: '20px',  padding: '12px' }}>Proceed to Checkout</button>
    </aside>  

  
  </div>
   
   {/* 2. WHY US */}
   <div>
    <h2 style={{ fontFamily: "'Poppins', sans-serif", color: '#0a7a42', fontSize: 25, fontWeight: 700}}>Why Shop With Mare Tropical?</h2>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
      <div style={{ border: '1px solid #ddd', background: 'orange', padding: 14, textAlign: 'center', borderRadius: 10 }}><b style={{ fontSize: 20, fontWeight: 1000, color: 'beige'}}>🌴<br/> Farm Fresh</b><p style={{color: 'purple'}}>• Locally sourced daily from coastal farms.</p></div>
      <div style={{ border: '1px solid #ddd', background: 'yellow', padding: 14, textAlign: 'center', borderRadius: 10 }}><b style={{ fontSize: 20, fontWeight: 1000}}>🚚 <br/>Fast Delivery</b><p style={{color: 'purple'}}>• Delivered within 2hours in Mombasa.</p></div>
      <div style={{ border: '1px solid #ddd', background: 'purple', padding: 14, textAlign: 'center', borderRadius: 10 }}><b style={{ fontSize: 20, fontWeight: 1000, color: 'green'}}>💰 <br/>Fair Prices</b><p style={{color: 'orange'}}>• Fresh quality at honest coastal prices.</p></div>      
     <div><p style={{color: 'black', fontWeight: 'blold'}}><span style={{background: 'orange', color: 'white', padding: 10, margin: 4, borderRadius: 40 }}><b>1</b></span>Browse & Select</p></div>
     <div><p style={{color: 'black', fontWeight: 'blold'}}><span style={{background: 'orange', color: 'white', padding: 10, margin: 4, borderRadius: 40 }}><b>2</b></span>Checkout & Pay</p></div>
     <div><p style={{color: 'black', fontWeight: 'blold'}}><span style={{background: 'orange', color: 'white', padding: 10, margin: 4, borderRadius: 40 }}><b>3</b></span>We Deliver to You</p></div>

    </div>
  </div>

   {/* 3. HOW IT WORKS */}
  <div>
    <h2 style={{ fontFamily: "'Poppins', sans-serif", color: '#0a7a42', marginTop: 30 }}>How It Works</h2>
    <p style={{ lineHeight: 1.8 }}>
      <b>1.</b> Browse the shop below<br/>
      <b>2.</b> Add what you want to cart<br/>
      <b>3.</b> Checkout on WhatsApp / M-Pesa<br/>
      <b>4.</b> We deliver fresh smoothies to your door
    </p>
  </div>

    {/* 4. ABOUT */}
 <div>
    <h2 style={{ fontFamily: "'Poppins', sans-serif", color: '#0a7a42', marginTop: 30 }}>About Mare Tropical</h2>
    <p style={{ lineHeight: 1.7, color: '#444' }}>
    <b>
      We started in Mombasa with one simple idea: coastal produce should taste like it just left the farm.
      Today we work with 20+ small farmers across the Coast to bring you the freshest tropical fruits, 
      vegetables and spices — every single day.
    </b>
    </p>
  </div>

  {/* 5. 10% OFFER */}
 <div style={{display: 'flex', justifyContent: 'center'}}>
  <div style={{background: 'green', color: 'white', width: '90%', textAlign: 'center', padding: '5px', borderRadius: '20px', fontWeight: 900}}>
   <h2>GET 10% OFF your first order</h2>
   <h3>Use code MARE10 at checkout • Valid for first-time customers</h3>
  </div>
 </div>
  
  {/* 6. CUSTOMER FEEDBACK */}
  <div style={{background: 'beige'}}>
   <h1 style={{fontWeight: 1000}}>Customers Love Us</h1>
    <div style={{dispay: 'grid', gridTemplateColumn: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '26px', width: '100%'}}>
     <div style={{background: '#f5d6a8', padding: '10px', marginBottom: '10px', borderRadius: '0 20px 35px 30px'}}>
       <h3><b>"The Mango Tango is so fresh! Delivered cold and quick to Nyali. Best in town."</b></h3>
       <p>Proudly local, sustainably sourced, made with love in Mombasa.</p>
       <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
        <p>Asha M. --- Nyali, Mombasa</p>
        <stars style={{ color: 'gold', letterSpacing: '2px' }} rating={4}/> 
       </div>
     </div>
     <div style={{background: '#f5d6a8', padding: '10px', marginBottom: '10px', borderRadius: '0 20px 35px 30px'}}>
       <h3><b>"The Mango Tango is so fresh! Delivered cold and quick to Nyali. Best in town."</b></h3>
       <p>Proudly local, sustainably sourced, made with love in Mombasa.</p>

     </div>
   
   </div>

  </div>

    {/* 5. CONTACT / FOOTER */}
   <footer style={{position: 'sticky',
  bottom: 0,
  zIndex: 10,
  background: '#0a7a42',
  borderRadius: '35px 35px 0 0',
  padding: 20,
  
  alignItems: 'center',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
    <div style={{ background: '#0a7a42', color: 'white', fontSize: '1em', textAlign: 'center' }}>
      <p><b>Mare Tropical • Mombasa, Kenya</b></p> <br/>
      <p>Open Daiy • 8am - 7pm</p><br/>
      <button style={{ background: 'white', color: 'green', borderRadius: 10}}> Chat On Whatsapp</button>
     
    </div>
  </footer>

  </div>
  </div>
)}

        {showForm && isAdmin && (
          <div style={{ background: 'white', borderRadius: 16, border: '1px solid #e8f0e9', padding: 20, marginBottom: 20, maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' }}>
            <ProductForm product={editingProduct} onSaved={() => { setRefreshKey(k => k + 1); setShowForm(false); setEditingProduct(null); }} onCancel={() => { setShowForm(false); setEditingProduct(null); }} />
          </div>
        )}

        {showProducts ? (
          <div style={{ background: 'white', borderRadius: 16, border: '1px solid #e8f0e9', padding: 20 }}>
            <ProductList key={refreshKey} onEdit={openEdit} onAdd={openAdd} onChanged={() => setRefreshKey(k => k + 1)} />
          </div>
        ) : (

            <div style={{ 
  display: 'grid', 
  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
  gap: 16,
  background: '#f6fbf6',
  padding: 16,
  borderRadius: 16
}}>
  {[
    { icon: '💻', title: '4 Products', desc: 'From MongoDB Atlas' },
    { icon: '⚡', title: 'Vercel API', desc: 'Vercel Backend' },
    { icon: '🎨', title: 'Render Frontend', desc: 'React on Render.com' }
  ].map(card => (
    <div key={card.title} style={{ 
      background: 'white', 
      padding: 20, 
      borderRadius: 16, 
      border: '1px solid #d9ead9',
      boxShadow: '0 4px 12px rgba(10, 122, 66, 0.06)'
    }}>
      <div style={{ 
        fontSize: 26,
        background: '#e8f5e9',
        width: 48,
        height: 48,
        borderRadius: 12,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {card.icon}
      </div>
      <div style={{ fontWeight: 800, marginTop: 12, fontSize: 16, color: '#123524' }}>
        {card.title}
      </div>
      <div style={{ fontSize: 13, color: '#6b7e71', marginTop: 4 }}>
        {card.desc}
      </div>
      <div style={{ 
        marginTop: 12,
        color: '#0a7a42',
        fontWeight: 700,
        fontSize: 13
      }}>
        Learn more →
      </div>
    </div>
  ))}
</div>


        )}
      </div>
    </div>
  )
}

export default function App() {
  return <AdminProvider><Shop /></AdminProvider>
}
