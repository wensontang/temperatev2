import React, {useRef, useEffect, useState} from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

/**
 * Component to load and display a GLTF/GLB 3D scene
 * 
 * Usage:
 * <GLTFSceneLoader 
 *   modelPath="/models/forest-scene.glb" 
 *   onLoaded={(scene) => console.log('Scene loaded!', scene)}
 * />
 */
export default function GLTFSceneLoader({ modelPath, onLoaded, cameraPosition = [0, 5, 10] }) {
  const mount = useRef()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const el = mount.current
    if (!el || !modelPath) return

    let cleanup = null
    
    let w = el.clientWidth, h = el.clientHeight
    if (w === 0 || h === 0) {
      const checkDimensions = () => {
        if (!el) return
        w = el.clientWidth
        h = el.clientHeight
        if (w === 0 || h === 0) {
          requestAnimationFrame(checkDimensions)
          return
        }
        cleanup = initScene()
      }
      requestAnimationFrame(checkDimensions)
      return () => {
        if (cleanup) cleanup()
      }
    }
    
    cleanup = initScene()
    
    function initScene() {
      if (!el) return null

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(45, w/h || 1, 0.1, 1000)
      camera.position.set(...cameraPosition)

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setSize(w, h)
      renderer.setPixelRatio(window.devicePixelRatio || 1)
      renderer.setClearColor(0x000000, 0) // Transparent background
      el.appendChild(renderer.domElement)

      // Add default lighting (will be supplemented by scene lights if present)
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
      scene.add(ambientLight)
      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
      directionalLight.position.set(5, 10, 5)
      scene.add(directionalLight)

      // Load GLTF/GLB scene
      const loader = new GLTFLoader()
      let loadedScene = null

      loader.load(
        modelPath,
        (gltf) => {
          // The gltf object contains:
          // - gltf.scene: The main THREE.Scene
          // - gltf.scenes: Array of scenes (if multiple)
          // - gltf.animations: Array of animations
          // - gltf.cameras: Array of cameras
          // - gltf.asset: Metadata

          loadedScene = gltf.scene
          
          // If the GLTF has its own camera, you might want to use it
          // Otherwise, use the default camera we created
          
          // Add the loaded scene to our scene
          scene.add(loadedScene)

          // Auto-fit camera to scene bounds (optional)
          const box = new THREE.Box3().setFromObject(loadedScene)
          const center = box.getCenter(new THREE.Vector3())
          const size = box.getSize(new THREE.Vector3())
          const maxDim = Math.max(size.x, size.y, size.z)
          const fov = camera.fov * (Math.PI / 180)
          const cameraZ = Math.abs(maxDim / 2 / Math.tan(fov / 2))
          camera.position.set(center.x, center.y, center.z + cameraZ * 1.5)
          camera.lookAt(center)

          setLoading(false)
          if (onLoaded) {
            onLoaded(gltf.scene, gltf)
          }
        },
        (progress) => {
          // Loading progress
          const percent = (progress.loaded / progress.total) * 100
          console.log(`Loading: ${percent.toFixed(2)}%`)
        },
        (err) => {
          console.error('Error loading GLTF:', err)
          setError(err.message || 'Failed to load 3D model')
          setLoading(false)
        }
      )

      // Animation loop
      let rafId
      const clock = new THREE.Clock()
      const animate = () => {
        if (loadedScene) {
          // Update any animations if present
          // You can access gltf.animations and use THREE.AnimationMixer here
        }
        renderer.render(scene, camera)
        rafId = requestAnimationFrame(animate)
      }
      animate()

      // Handle resize
      function handleResize() {
        if (!el) return
        const w = el.clientWidth, h = el.clientHeight
        if (w > 0 && h > 0) {
          camera.aspect = w/h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
      }
      window.addEventListener('resize', handleResize)

      return () => {
        cancelAnimationFrame(rafId)
        window.removeEventListener('resize', handleResize)
        
        // Cleanup
        if (loadedScene) {
          scene.remove(loadedScene)
          loadedScene.traverse((child) => {
            if (child.isMesh) {
              child.geometry?.dispose()
              if (Array.isArray(child.material)) {
                child.material.forEach(mat => mat.dispose())
              } else {
                child.material?.dispose()
              }
            }
          })
        }
        
        renderer.dispose()
        if (el && renderer.domElement.parentNode === el) {
          el.removeChild(renderer.domElement)
        }
      }
    }
    
    return () => {
      if (cleanup) cleanup()
    }
  }, [modelPath, onLoaded, cameraPosition])

  return (
    <div ref={mount} style={{ width: '100%', height: '100%', position: 'relative' }}>
      {loading && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#666',
          fontSize: '14px'
        }}>
          Loading 3D scene...
        </div>
      )}
      {error && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#cc0000',
          fontSize: '14px',
          textAlign: 'center',
          padding: '20px'
        }}>
          Error: {error}
        </div>
      )}
    </div>
  )
}

