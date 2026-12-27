import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../utils/motion.js'

const TERRAIN_VERTEX = `
  uniform float uTime;
  uniform float uScroll;
  varying float vElev;
  varying vec2 vUv;

  float ridge(vec2 p) {
    float h = 0.0;
    h += sin(p.x * 0.28 + uTime * 0.16) * cos(p.y * 0.24 - uTime * 0.1) * 1.45;
    h += sin(p.x * 0.56 - p.y * 0.42 + uTime * 0.2) * 0.65;
    h += cos(p.x * 1.05 + p.y * 0.85) * 0.28;
    // Dramatic Andean spine across the middle
    float spine = exp(-pow(p.y * 0.18, 2.0)) * 1.2;
    return h * 0.85 + spine;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    float e = ridge(pos.xz + vec2(uScroll * 3.0, 0.0));
    pos.y += e;
    vElev = e;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const TERRAIN_FRAGMENT = `
  uniform vec3 uAccent;
  uniform float uTime;
  varying float vElev;
  varying vec2 vUv;

  void main() {
    float radial = length((vUv - 0.5) * vec2(1.9, 1.7));
    float mask = 1.0 - smoothstep(0.32, 0.96, radial);

    float elevNorm = clamp((vElev + 1.4) / 3.8, 0.0, 1.0);
    float pulse = 0.5 + 0.5 * sin(vUv.x * 10.0 - uTime * 0.85);
    float redMix = smoothstep(0.62, 0.95, elevNorm) * (0.55 + 0.45 * pulse);

    vec3 col = mix(vec3(0.42, 0.46, 0.55), uAccent, redMix);
    float alpha = (0.14 + elevNorm * 0.34) * mask;
    gl_FragColor = vec4(col, alpha);
  }
`

export default function AndesTerrainCanvas({ scrollProgressRef }) {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return undefined
    }

    const reduced = prefersReducedMotion()
    const isMobile = window.innerWidth < 768
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2))
    renderer.setClearColor(0x06070a, 0)

    const canvas = renderer.domElement
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.display = 'block'
    host.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80)
    camera.position.set(0, 5.2, 12.6)
    camera.lookAt(0, 0.4, -2.5)

    const geo = new THREE.PlaneGeometry(36, 22, isMobile ? 36 : 64, isMobile ? 24 : 40)
    geo.rotateX(-Math.PI / 2)

    const mat = new THREE.ShaderMaterial({
      vertexShader: TERRAIN_VERTEX,
      fragmentShader: TERRAIN_FRAGMENT,
      wireframe: true,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uAccent: { value: new THREE.Color('#E01F25') },
      },
    })

    const terrain = new THREE.Mesh(geo, mat)
    terrain.position.set(0, -1.3, -1.5)
    scene.add(terrain)

    const resize = () => {
      const w = host.clientWidth || window.innerWidth
      const h = host.clientHeight || 540
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(host)

    const pointerTarget = new THREE.Vector2(0, 0)
    const pointer = new THREE.Vector2(0, 0)
    const onPointerMove = (e) => {
      const rect = host.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1)
      pointerTarget.set(nx, ny)
    }
    if (!isCoarse) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
    }

    let contextLost = false
    const onLost = (e) => {
      e.preventDefault()
      contextLost = true
    }
    const onRestored = () => {
      contextLost = false
    }
    canvas.addEventListener('webglcontextlost', onLost, false)
    canvas.addEventListener('webglcontextrestored', onRestored, false)

    let visible = false
    let rafId = 0
    const clock = new THREE.Clock()

    const renderFrame = (t) => {
      if (contextLost) return
      pointer.lerp(pointerTarget, 0.04)
      mat.uniforms.uTime.value = t
      mat.uniforms.uScroll.value = scrollProgressRef?.current ?? 0
      camera.position.x = pointer.x * 0.9
      camera.position.y = 5.2 + pointer.y * 0.35
      camera.lookAt(0, 0.4, -2.5)
      renderer.render(scene, camera)
    }

    const tick = () => {
      if (!visible) return
      renderFrame(clock.getElapsedTime())
      rafId = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false
        if (visible && !reduced && !rafId) {
          clock.getDelta()
          rafId = requestAnimationFrame(tick)
        } else if (!visible && rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { threshold: 0.05 }
    )
    io.observe(host)

    renderFrame(1.2)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      io.disconnect()
      ro.disconnect()
      if (!isCoarse) window.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      if (canvas.parentNode === host) host.removeChild(canvas)
    }
  }, [scrollProgressRef])

  return <div ref={hostRef} className="andes-webgl" aria-hidden="true" />
}
