import React, {useEffect, useState} from 'react'
import {useParams, Link, useNavigate} from 'react-router-dom'
import axios from 'axios'
import { useCart } from '../store/CartContext'

export default function Product(){
  const {id} = useParams()
  const [p,setP] = useState(null)
  const { addItem } = useCart()
  const navigate = useNavigate()
  useEffect(()=>{axios.get(`/api/products/${id}`).then(r=>setP(r.data)).catch(()=>setP(null))},[id])
  if(!p) return <div style={{padding:24}}>Loading...</div>
  
  // Map product ID to image filename (lake-surface uses "surface")
  const getImageName = (productId, num) => {
    if (productId === 'lake-surface') {
      return `surface${num}.jpg`
    }
    return `${productId}${num}.jpg`
  }
  
  return (
    <div className="product-page">
      {/* header is rendered globally by shared Nav */}
      <main className="product-main">
        <div className="product-content">
          {/* Left column - Image gallery */}
          <div className="product-images">
            <div className="product-main-image">
              <img src={`/images/${getImageName(p.id, 1)}`} alt={p.name} />
            </div>
            <div className="product-thumbnails">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="product-thumbnail">
                  <img src={`/images/${getImageName(p.id, i)}`} alt={`${p.name} view ${i}`} onError={(e) => {
                    e.target.style.display = 'none'
                  }} />
                </div>
              ))}
            </div>
          </div>

          {/* Right column - Product info */}
          <div className="product-info">
            <h1 className="product-name">{p.name}</h1>
            <p className="product-description">{p.description}</p>
          </div>
        </div>

        {/* Bottom right - Tailor button */}
        <button className="product-tailor-btn" onClick={() => navigate(`/customize/${p.id}`)}>
          CLICK TO TAILOR
        </button>
      </main>
    </div>
  )
}
