import React, {useState} from 'react'
import axios from 'axios'
import { useCart } from '../store/CartContext'
import { useNavigate, Link } from 'react-router-dom'

export default function Checkout(){
  const {items,subtotal,clear} = useCart()
  const [form,setForm] = useState({name:'',email:'',address:''})
  const [loading,setLoading] = useState(false)
  const nav = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    if(items.length===0) return alert('Cart is empty')
    setLoading(true)
    try{
      const res = await axios.post('/api/orders', {customer:form, items, total:subtotal})
      clear()
      nav(`/order/${res.data.order.id}`)
    }catch(err){console.error(err); alert('Could not place order')}
    finally{setLoading(false)}
  }

  return (
    <div>
      {/* header is rendered globally by shared Nav */}
      <main style={{padding:24}}>
        <h1>Checkout</h1>
        <form onSubmit={submit} style={{maxWidth:640,display:'flex',flexDirection:'column',gap:12}}>
          <input placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
          <input placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
          <textarea placeholder="Shipping address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} required />
          <div style={{fontWeight:700}}>Total: ${subtotal}</div>
          <div>
            <button type="submit" disabled={loading}>{loading ? 'Placing order...' : 'Place order'}</button>
          </div>
        </form>
      </main>
    </div>
  )
}
