import React, {useEffect, useRef, useState} from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../store/CartContext'
import axios from 'axios'
import ForestBackground from '../shared/ForestBackground'

export default function Home(){
  const [products,setProducts] = useState([])
  useEffect(()=>{axios.get('/api/products').then(r=>setProducts(r.data))},[])
  const featuredRef = useRef()
  const scrollToFeatured = () => {
    if (featuredRef.current) {
      const elementPosition = featuredRef.current.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - 84 // Account for navbar height
      const startPosition = window.pageYOffset
      const distance = offsetPosition - startPosition
      const duration = 2000 // 2 seconds for slow, smooth scroll
      let startTime = null
      
      const easeInOutCubic = (t) => {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      }
      
      const animateScroll = (currentTime) => {
        if (startTime === null) startTime = currentTime
        const timeElapsed = currentTime - startTime
        const progress = Math.min(timeElapsed / duration, 1)
        const easedProgress = easeInOutCubic(progress)
        
        window.scrollTo(0, startPosition + distance * easedProgress)
        
        if (progress < 1) {
          requestAnimationFrame(animateScroll)
        }
      }
      
      requestAnimationFrame(animateScroll)
    }
  }

  const { count } = useCart()

  // Filter to only show the 4 specified products in the desired order
  const featuredProductIds = ['time', 'lake-surface', 'cloud', 'column']
  const featuredProducts = featuredProductIds
    .map(id => products.find(p => p.id === id || p.slug === id))
    .filter(Boolean) // Remove any undefined products

  return (
    <div>
      {/* header is rendered globally by shared Nav */}

      <main>
        <section className="hero-landing">
          <div className="hero-bg"><ForestBackground /></div>
          <div className="hero-content">
            <h1 className="hero-title">TEMPERATE</h1>
            <p className="hero-descriptor">Nature, designed for your home, tailored to your taste.</p>
          </div>
          <button className="down-arrow" aria-label="Scroll to featured" onClick={scrollToFeatured}>
            <svg className="chev" viewBox="0 0 16 8" xmlns="http://www.w3.org/2000/svg"><polyline points="1,1 8,7 15,1"/></svg>
            <svg className="chev" viewBox="0 0 16 8" xmlns="http://www.w3.org/2000/svg"><polyline points="1,1 8,7 15,1"/></svg>
          </button>
        </section>

        <section id="featured" ref={featuredRef} className="featured-section">
          <h2 className="featured-title">Featured</h2>
          <div className="product-grid">
            {featuredProducts.map(p=> {
              // Map product ID to image filename (lake-surface uses "surface")
              const imageName = p.id === 'lake-surface' ? 'surface1.jpg' : `${p.id}1.jpg`
              return (
              <Link key={p.id} to={`/product/${p.id}`} className="card">
                <div className="card-image-container">
                  <img src={`/images/${imageName}`} alt={p.name} className="card-image" />
                </div>
                <div className="card-content">
                  <div className="card-name">{p.name}</div>
                  <div className="card-price">${p.price.toLocaleString()}</div>
                </div>
              </Link>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}
