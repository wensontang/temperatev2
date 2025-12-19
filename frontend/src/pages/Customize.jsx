import React, {useState, useEffect} from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../store/CartContext'

export default function Customize(){
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [product, setProduct] = useState(null)
  const [customization, setCustomization] = useState({
    base: 'corundum',
    metal: 'brushed-aluminum',
    stone: 'banded-travertine',
    arch: 'curved',
    nozzle: 'teardrop'
  })

  useEffect(() => {
    if (id) {
      axios.get(`/api/products/${id}`).then(r => setProduct(r.data)).catch(() => setProduct(null))
    }
  }, [id])

  const getImageName = (productId) => {
    if (productId === 'lake-surface') return 'surface1.jpg'
    return `${productId}1.jpg`
  }

  const customizationOptions = {
    base: [
      { value: 'corundum', label: 'Corundum' },
      { value: 'marble', label: 'Marble' },
      { value: 'granite', label: 'Granite' }
    ],
    metal: [
      { value: 'brushed-aluminum', label: 'Brushed Aluminum' },
      { value: 'brass', label: 'Brass' },
      { value: 'nickel', label: 'Nickel' }
    ],
    stone: [
      { value: 'banded-travertine', label: 'Banded Travertine' },
      { value: 'calacatta', label: 'Calacatta' },
      { value: 'onyx', label: 'Onyx' }
    ],
    arch: [
      { value: 'curved', label: 'Curved Arch' },
      { value: 'straight', label: 'Straight' },
      { value: 'minimal', label: 'Minimal' }
    ],
    nozzle: [
      { value: 'teardrop', label: 'Teardrop Nozzle' },
      { value: 'standard', label: 'Standard' },
      { value: 'elongated', label: 'Elongated' }
    ]
  }

  const handleReset = () => {
    setCustomization({
      base: 'corundum',
      metal: 'brushed-aluminum',
      stone: 'banded-travertine',
      arch: 'curved',
      nozzle: 'teardrop'
    })
  }

  const handleSave = async () => {
    if (!product) return
    const res = await axios.post('/api/customizations', {
      productId: product.id,
      ...customization
    })
    alert('Configuration saved: ' + res.data.customization.id)
  }

  const handleAddToCart = () => {
    if (!product) return
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
      customization
    })
    navigate('/cart')
  }

  if (!product) return <div style={{padding:24}}>Loading...</div>

  return (
    <div className="customize-page">
      {/* header is rendered globally by shared Nav */}
      <main className="customize-main">
        <div className="customize-content">
          {/* Left side - Product image */}
          <div className="customize-image-section">
            <div className="customize-image-container">
              <img src={`/images/${getImageName(product.id)}`} alt={product.name} />
            </div>
          </div>

          {/* Right side - Cart summary */}
          <div className="customize-cart-section">
            <div className="customize-cart-box">
              <h3 className="customize-cart-title">CART</h3>
              <div className="customize-cart-product">{product.name}</div>
              <ul className="customize-cart-list">
                <li>{customizationOptions.base.find(o => o.value === customization.base)?.label} Base</li>
                <li>{customizationOptions.metal.find(o => o.value === customization.metal)?.label}</li>
                <li>{customizationOptions.stone.find(o => o.value === customization.stone)?.label}</li>
                <li>{customizationOptions.arch.find(o => o.value === customization.arch)?.label}</li>
                <li>{customizationOptions.nozzle.find(o => o.value === customization.nozzle)?.label}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar - Customization controls */}
        <div className="customize-bottom-bar">
          <div className="customize-variables">
            {Object.entries(customizationOptions).map(([key, options]) => (
              <div key={key} className="customize-variable">
                <label className="customize-variable-label">{key.toUpperCase()}</label>
                <select
                  className="customize-variable-select"
                  value={customization[key]}
                  onChange={(e) => setCustomization({...customization, [key]: e.target.value})}
                >
                  {options.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div className="customize-actions">
            <button className="customize-btn customize-btn-reset" onClick={handleReset}>
              RESET
            </button>
            <button className="customize-btn customize-btn-save" onClick={handleSave}>
              SAVE
            </button>
            <button className="customize-btn customize-btn-add" onClick={handleAddToCart}>
              ADD TO CART
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
