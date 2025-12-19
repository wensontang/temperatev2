import React, {useState} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../store/CartContext'
import CartDrawer from './CartDrawer'

export default function Nav(){
  const { count } = useCart()
  const [open,setOpen] = useState(false)
  const nav = useNavigate()

  return (
    <>
      <header className="top-nav">
        <div className="nav-left"><Link to="/our-story">OUR STORY</Link></div>
        <div className="nav-center"><Link to="/">TEMPERATE</Link></div>
        <div className="nav-right">
          <button className="cart-button" aria-label="Open cart" onClick={()=>setOpen(true)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 6h15l-1.5 9h-12L6 6z" stroke="#111" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="10" cy="20" r="1" fill="#111"/><circle cx="18" cy="20" r="1" fill="#111"/></svg>
            {count>0 && <span className="cart-badge">{count}</span>}
          </button>
        </div>
      </header>
      <CartDrawer open={open} onClose={()=>setOpen(false)} onGotoCheckout={()=>{ setOpen(false); nav('/checkout') }} />
    </>
  )
}
