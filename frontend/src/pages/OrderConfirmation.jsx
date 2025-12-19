import React, {useEffect, useState} from 'react'
import axios from 'axios'
import { useParams, Link } from 'react-router-dom'

export default function OrderConfirmation(){
  const {id} = useParams()
  const [order,setOrder] = useState(null)
  useEffect(()=>{axios.get(`/api/orders/${id}`).then(r=>setOrder(r.data.order)).catch(()=>setOrder(null))},[id])
  if(order===null) return <div style={{padding:24}}>Loading...</div>
  return (
    <div>
      {/* header is rendered globally by shared Nav */}
      <main style={{padding:24}}>
        <h1>Order Confirmed</h1>
        <p>Thank you, your order <strong>{order.id}</strong> has been placed.</p>
        <div style={{marginTop:12}}>
          <h3>Items</h3>
          <ul>
            {order.items.map(i=> <li key={i.id}>{i.name} x {i.qty} — ${i.price * i.qty}</li>)}
          </ul>
          <div style={{fontWeight:700}}>Total: ${order.total}</div>
        </div>
      </main>
    </div>
  )
}
