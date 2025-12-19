import React, {useRef, useEffect} from 'react'
import * as THREE from 'three'

export default function ForestBackground(){
  const mount = useRef()

  useEffect(()=>{
    const el = mount.current
    if (!el) return
    
    let cleanup = null
    
    let w = el.clientWidth, h = el.clientHeight
    if (w === 0 || h === 0) {
      let checkId = null
      const checkDimensions = () => {
        if (!el) return
        w = el.clientWidth
        h = el.clientHeight
        if (w === 0 || h === 0) {
          checkId = requestAnimationFrame(checkDimensions)
          return
        }
        cleanup = initScene()
      }
      checkId = requestAnimationFrame(checkDimensions)
      return () => {
        if (checkId) cancelAnimationFrame(checkId)
        if (cleanup) cleanup()
      }
    }
    
    cleanup = initScene()
    
    function initScene() {
      if (!el) return null
      
      const scene = new THREE.Scene()
      scene.fog = new THREE.FogExp2(0x1a2a3a, 0.005) // Darker blue fog to match water

      const camera = new THREE.PerspectiveCamera(60, w/h || 1, 0.1, 1000) // Wider FOV for closer view
      // Position camera above the lake, looking down at it - zoomed in closer
      camera.position.set(0, 6, 0) // Lower Y position for closer zoom
      camera.lookAt(0, 0, 0) // Look at the center of the lake

      const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true})
      renderer.setSize(w,h)
      renderer.setPixelRatio(window.devicePixelRatio || 1)
      renderer.setClearColor(0x1a2a3a, 1) // Dark blue background to match water
      el.appendChild(renderer.domElement)
      
      renderer.domElement.style.display = 'block'
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      renderer.domElement.style.position = 'absolute'
      renderer.domElement.style.top = '0'
      renderer.domElement.style.left = '0'

      // More even lighting across the waves - not just center
      const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.4)
      scene.add(hemi)
      // Main directional light - reduced intensity and positioned for more even coverage
      const dir = new THREE.DirectionalLight(0xffffff, 0.4)
      dir.position.set(0, 25, 5)
      scene.add(dir)
      // Additional directional lights from different angles for even coverage
      const dir2 = new THREE.DirectionalLight(0xffffff, 0.5)
      dir2.position.set(15, 20, 10)
      scene.add(dir2)
      const dir3 = new THREE.DirectionalLight(0xffffff, 0.5)
      dir3.position.set(-15, 20, 10)
      scene.add(dir3)
      const dir4 = new THREE.DirectionalLight(0xffffff, 0.4)
      dir4.position.set(0, 20, -15)
      scene.add(dir4)
      const ambient = new THREE.AmbientLight(0xffffff, 0.9)
      scene.add(ambient)

      // No ground plane needed - we're looking down at water

      // Create animated lake with waves - oblong shape
      const lakeWidth = 30  // Wider dimension
      const lakeHeight = 20 // Narrower dimension
      const lakeSegments = 128
      
      // Create oblong lake by creating a plane and then masking it to an ellipse
      const lakeGeo = new THREE.PlaneGeometry(lakeWidth, lakeHeight, lakeSegments, lakeSegments)
      const positions = lakeGeo.attributes.position
      const originalPositions = []
      const waveData = []
      
      // Store original positions and create wave data, masking to oblong shape
      for(let i = 0; i < positions.count; i++) {
        const x = positions.getX(i)
        const y = positions.getY(i) // This is the plane's Y, which will become world Z after rotation
        const z = positions.getZ(i) // This is the plane's Z (initially 0), which will become world -Y after rotation
        
        // Calculate distance from center in an elliptical shape
        const normalizedX = x / (lakeWidth / 2)
        const normalizedY = y / (lakeHeight / 2)
        const distFromCenter = Math.sqrt(normalizedX * normalizedX + normalizedY * normalizedY)
        
        // Store original position
        originalPositions.push({ x, y, z })
        
        // Only create wave data for points inside the oblong (ellipse)
        if (distFromCenter <= 1.0) {
          waveData.push({
            index: i,
            x, y,
            phase: Math.random() * Math.PI * 2,
            amplitude: (0.03 + Math.random() * 0.05) * (1 - distFromCenter * 0.1), // Much smaller amplitude
            speed: 0.4 + Math.random() * 0.4,
            distFromCenter
          })
        } else {
          // Points outside the ellipse - push them down to create the edge
          positions.setZ(i, -0.5) // Push down to be below ground
        }
      }
      lakeGeo.computeVertexNormals()
      
      const lakeMat = new THREE.MeshStandardMaterial({
        color: 0x1a2a3a, // Much darker water
        roughness: 0.25, // Increased roughness to reduce bright reflections
        metalness: 0.4, // Slightly reduced metalness
        transparent: true,
        opacity: 0.95,
        envMapIntensity: 0.7 // Reduced intensity to make white reflections less bright
      })
      const lake = new THREE.Mesh(lakeGeo, lakeMat)
      lake.rotation.x = -Math.PI/2
      lake.position.y = 0.1 // Slightly above ground
      scene.add(lake)
      
      // Add a subtle rim/edge to the lake (oblong shape)
      const rimShape = new THREE.Shape()
      const rimWidth = lakeWidth / 2
      const rimHeight = lakeHeight / 2
      rimShape.ellipse(0, 0, rimWidth, rimHeight, 0, Math.PI * 2, false)
      const rimHole = new THREE.Path()
      rimHole.ellipse(0, 0, rimWidth - 0.2, rimHeight - 0.2, 0, Math.PI * 2, true)
      rimShape.holes.push(rimHole)
      const lakeRimGeo = new THREE.ShapeGeometry(rimShape)
      const lakeRimMat = new THREE.MeshStandardMaterial({
        color: 0x3a5a6a,
        roughness: 0.8
      })
      const lakeRim = new THREE.Mesh(lakeRimGeo, lakeRimMat)
      lakeRim.rotation.x = -Math.PI/2
      lakeRim.position.y = 0.05
      scene.add(lakeRim)
      
      // Store references for cleanup
      const sceneObjects = { lake, lakeRim, lakeRimGeo, lakeRimMat }

      // No mouse parallax - camera stays fixed to avoid animation issues

      let rafId
      const clock = new THREE.Clock()
      const animate = ()=>{
        const t = clock.getElapsedTime()
        
        // Animate lake waves - modify Z coordinate (which becomes world Y after -90° X rotation)
        // The plane is rotated -90° on X, so plane Z becomes world -Y (vertical)
        // Since plane Z starts at 0, we set it to the negative wave displacement for upward motion
        waveData.forEach(wd => {
          const x = wd.x
          const y = wd.y // This is plane Y, becomes world Z after rotation
          
          // Multiple wave frequencies for realistic water
          const wave1 = Math.sin(t * wd.speed + (x + y) * 0.3 + wd.phase) * wd.amplitude
          const wave2 = Math.sin(t * wd.speed * 1.5 + (x - y) * 0.4 + wd.phase + Math.PI/4) * wd.amplitude * 0.6
          const wave3 = Math.sin(t * wd.speed * 0.7 + Math.sqrt(x*x + y*y) * 0.5 + wd.phase) * wd.amplitude * 0.4
          
          // Radial waves from center - much subtler
          const radialWave = Math.sin(t * 0.3 + Math.sqrt(x*x + y*y) * 0.8) * 0.005
          
          // Additional wave pattern to ensure edges are animated too - much subtler
          const edgeWave = Math.sin(t * 0.5 + x * 0.2 + y * 0.2) * 0.008
          
          // Total wave displacement
          const waveDisplacement = wave1 + wave2 + wave3 + radialWave + edgeWave
          
          // Modify Z coordinate (plane's Z becomes world -Y after rotation, so negative = upward)
          // Original Z is 0, so we set it to negative displacement for upward waves
          positions.setZ(wd.index, -waveDisplacement)
        })
        positions.needsUpdate = true
        lakeGeo.computeVertexNormals()
        
        // Camera stays fixed - no movement (rotation already applied in init, no need to call lookAt again)

        renderer.render(scene, camera)
        rafId = requestAnimationFrame(animate)
      }
      animate()

      function handleResize(){
        if (!el) return
        const w = el.clientWidth, h = el.clientHeight
        if (w > 0 && h > 0) {
          camera.aspect = w/h
          camera.updateProjectionMatrix()
          renderer.setSize(w,h)
        }
      }
      window.addEventListener('resize', handleResize)

      return ()=>{
        cancelAnimationFrame(rafId)
        window.removeEventListener('resize', handleResize)
        
        // Cleanup
        sceneObjects.lake.geometry.dispose()
        sceneObjects.lake.material.dispose()
        sceneObjects.lakeRim.geometry.dispose()
        sceneObjects.lakeRim.material.dispose()
        
        renderer.dispose()
        if (el && renderer.domElement.parentNode === el) {
          el.removeChild(renderer.domElement)
        }
      }
    }
    
    return () => {
      if (cleanup) cleanup()
    }
  },[])

  return <div ref={mount} style={{width:'100%',height:'100%'}} />
}
