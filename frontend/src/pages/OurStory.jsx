import React from 'react'
import { Link } from 'react-router-dom'

export default function OurStory(){
  return (
    <div>
      {/* header is rendered globally by shared Nav */}
      <main style={{padding:40}}
      >
        <h1>Our Story</h1>
        <p style={{maxWidth:760,color:'#333'}}>Temperate is an experimental studio and boutique focused on slow-made sculptural pieces. This placeholder paragraph should be replaced with a carefully crafted brand story: its origins, manufacturing approach, materials, and the design philosophy that informs each piece. The homepage hero is intended for quick brand positioning while this page gives customers the detailed narrative that builds trust and desire.</p>

        <h2 style={{marginTop:24}}>Craft & Process</h2>
        <p style={{maxWidth:760,color:'#333'}}>Each Temperate piece is designed to be noticed quietly; finishes are selected to patinate gracefully over time. Manufacturing partners are small-batch artisans in our region — we favor materials with longevity and a reduced environmental footprint.</p>

        <h2 style={{marginTop:24}}>Contact</h2>
        <p style={{maxWidth:760,color:'#333'}}>For inquiries: info@temperate.example</p>
      </main>
    </div>
  )
}
