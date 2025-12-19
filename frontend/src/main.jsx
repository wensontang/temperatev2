import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './store/CartContext'
import Nav from './shared/Nav'
import Home from './pages/Home'
import Product from './pages/Product'
import Customize from './pages/Customize'
import OurStory from './pages/OurStory'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CartProvider>
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:id" element={<OrderConfirmation />} />
        <Route path="/customize/:id?" element={<Customize />} />
      </Routes>
    </BrowserRouter>
    </CartProvider>
  </React.StrictMode>
)
