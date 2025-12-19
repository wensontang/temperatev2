import React, {createContext, useContext, useEffect, useState} from 'react'

const CartContext = createContext(null)

export function CartProvider({children}){
  const [items,setItems] = useState(()=>{
    try{const raw = localStorage.getItem('temperate_cart'); return raw ? JSON.parse(raw) : []}catch(e){return []}
  })

  useEffect(()=>{localStorage.setItem('temperate_cart', JSON.stringify(items))},[items])

  const addItem = (item)=>{
    setItems(prev=>{
      const found = prev.find(p=>p.id===item.id)
      if(found) return prev.map(p=>p.id===item.id?{...p,qty:(p.qty||1)+(item.qty||1)}:p)
      return [...prev,{...item,qty:item.qty||1}]
    })
  }
  const removeItem = (id)=> setItems(prev=>prev.filter(p=>p.id!==id))
  const updateQty = (id,qty)=> setItems(prev=>prev.map(p=>p.id===id?{...p,qty}:p))
  const clear = ()=> setItems([])
  const count = items.reduce((s,i)=>s+(i.qty||0),0)
  const subtotal = items.reduce((s,i)=>s + (i.price || 0) * (i.qty || 1),0)

  return (
    <CartContext.Provider value={{items,addItem,removeItem,updateQty,clear,count,subtotal}}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){
  const ctx = useContext(CartContext)
  if(!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
