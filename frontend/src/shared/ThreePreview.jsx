import React, {useRef, useEffect} from 'react'
import * as THREE from 'three'

export default function ThreePreview({options}){
  const root = useRef()
  useEffect(()=>{
    const el = root.current
    const w = el.clientWidth, h = el.clientHeight
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, w/h, 0.1, 1000)
    camera.position.set(0,1.2,2.4)
    const renderer = new THREE.WebGLRenderer({antialias:true})
    renderer.setSize(w,h)
    el.appendChild(renderer.domElement)

    const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2)
    scene.add(light)

    const geo = new THREE.BoxGeometry(1,0.6,0.4)
    const mat = new THREE.MeshStandardMaterial({color: options && options.metal === 'brass' ? 0xccaa66 : 0x999999, metalness:0.8, roughness:0.3})
    const mesh = new THREE.Mesh(geo, mat)
    scene.add(mesh)

    const animate = ()=>{requestAnimationFrame(animate); mesh.rotation.y += 0.006; renderer.render(scene, camera)}
    animate()

    function handleResize(){const w=el.clientWidth,h=el.clientHeight; renderer.setSize(w,h); camera.aspect=w/h; camera.updateProjectionMatrix()}
    window.addEventListener('resize', handleResize)
    return ()=>{window.removeEventListener('resize', handleResize); renderer.dispose(); el.removeChild(renderer.domElement)}
  },[options])
  return <div ref={root} style={{width:'100%',height:'100%'}} />
}
