const express = require('express')
const router = express.Router()

const orders = []

router.post('/', (req,res)=>{
  const { customer, items, total } = req.body || {}
  if(!customer || !items) return res.status(400).json({ error: 'Invalid order' })
  const id = Math.random().toString(36).slice(2,9)
  const order = { id, customer, items, total, createdAt: new Date().toISOString() }
  orders.push(order)
  res.status(201).json({ ok:true, order })
})

router.get('/:id', (req,res)=>{
  const o = orders.find(x=>x.id === req.params.id)
  if(!o) return res.status(404).json({ error: 'Not found' })
  res.json({ order: o })
})

module.exports = router
