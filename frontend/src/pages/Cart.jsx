import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../store/CartContext'

export default function Cart(){
  const {items,updateQty,removeItem,subtotal,clear} = useCart()
  const nav = useNavigate()
  return (
    <div>
      {/* header is rendered globally by shared Nav */}
      <main style={{padding:24}}>
        <h1>Your Cart</h1>
        {items.length === 0 ? (
          <div style={{padding:24,background:'#fafafa'}}>Your cart is empty. <Link to="/">Shop featured</Link>.</div>
        ) : (
          <div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 120px 80px',gap:12,alignItems:'center'}}>
              {items.map(i=> (
                <React.Fragment key={i.id}>
                  <div style={{display:'flex',gap:12,alignItems:'center'}}>
                    <img src={`/images/${i.id}1.jpg`} alt="" style={{width:96,height:72,objectFit:'cover'}} />
                    <div>
                      <div style={{fontWeight:700}}>{i.name}</div>
                      <div style={{color:'#666'}}>${i.price}</div>
                    </div>
                  </div>
                  <div>
                    <input type="number" value={i.qty} min={1} onChange={e=>updateQty(i.id,Math.max(1,parseInt(e.target.value||1)))} style={{width:72}} />
                  </div>
                  <div>
                    <button onClick={()=>removeItem(i.id)} style={{background:'#eee',color:'#111'}}>Remove</button>
                  </div>
                </React.Fragment>
              ))}
            </div>

            <div style={{marginTop:24}}>
              <div style={{fontWeight:700}}>Subtotal: ${subtotal}</div>
              <div style={{marginTop:12}}>
                <Link to="/checkout"><button>Proceed to Checkout</button></Link>
                <button onClick={()=>clear()} style={{marginLeft:12,background:'#eee',color:'#111'}}>Clear</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
