import React from 'react'
import { useCart } from '../store/CartContext'

export default function CartDrawer({open,onClose,onGotoCheckout}){
  const { items, updateQty, removeItem, subtotal } = useCart()
  return (
    <>
      <div className={`cart-overlay ${open ? 'visible' : ''}`} onClick={onClose} />
      <aside className={`cart-drawer ${open ? 'open' : ''}`} role="dialog" aria-hidden={!open}>
        <div style={{padding:20,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{fontWeight:700}}>Your Cart</div>
          <button onClick={onClose} style={{background:'transparent',border:0}}>Close</button>
        </div>
        <div style={{padding:'0 20px 20px 20px',overflowY:'auto',maxHeight:'60vh'}}>
          {items.length === 0 ? (
            <div style={{padding:12,background:'#fafafa'}}>Your cart is empty.</div>
          ) : (
            items.map(i=> (
              <div key={i.id} style={{display:'flex',gap:12,alignItems:'center',padding:8,borderBottom:'1px solid #eee'}}>
                <img src={`/images/${i.id}1.jpg`} alt="" style={{width:72,height:54,objectFit:'cover'}} />
                <div style={{flex:1}}>
                  <div style={{fontWeight:700}}>{i.name}</div>
                  <div style={{color:'#666'}}>${i.price}</div>
                </div>
                <div>
                  <input type="number" value={i.qty} min={1} onChange={e=>updateQty(i.id,Math.max(1,parseInt(e.target.value||1)))} style={{width:72}} />
                </div>
                <div>
                  <button onClick={()=>removeItem(i.id)} style={{background:'#eee',color:'#111'}}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>
        <div style={{padding:20,borderTop:'1px solid #eee'}}>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:12}}>
            <div style={{fontWeight:700}}>Subtotal</div>
            <div style={{fontWeight:700}}>${subtotal}</div>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button onClick={onGotoCheckout} style={{flex:1}}>Checkout</button>
            <button onClick={onClose} style={{background:'#eee'}}>Close</button>
          </div>
        </div>
      </aside>
    </>
  )
}
