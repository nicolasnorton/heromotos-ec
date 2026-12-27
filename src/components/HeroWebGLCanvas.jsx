import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../utils/motion.js'

const GRID_VERTEX = `
  varying vec3 vWorldPos;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`

const GRID_FRAGMENT = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform vec3 uAccent;
  varying vec3 vWorldPos;
  varying vec2 vUv;

  float gridLine(vec2 coord, float scale, float thickness) {
    vec2 p = coord / scale;
    vec2 grid = abs(fract(p - 0.5) - 0.5) / max(fwidth(p), vec2(0.0005));
    float line = min(grid.x, grid.y);
    return 1.0 - smoothstep(0.0, thickness, line);
  }

  void main() {
    float drift = uTime * 1.15 + uScroll * 18.0;
    vec2 coord = vec2(vWorldPos.x, vWorldPos.z + drift);

    float minor = gridLine(coord, 1.25, 1.15) * 0.22;
    float major = gridLine(coord, 5.0, 1.45) * 0.48;
    float lines = max(minor, major);

    float dist = length(vWorldPos.xz - vec2(0.0, -3.5));
    float radialFade = 1.0 - smoothstep(4.0, 26.0, dist);
    float horizonFade = smoothstep(-28.0, -2.0, vWorldPos.z);
    float fade = radialFade * horizonFade;

    // Sweeping Hero Red pulse along Z receding toward horizon
    float wavePos = mod(uTime * 3.8, 30.0) - 18.0;
    float pulse = exp(-pow((vWorldPos.z - wavePos) * 0.28, 2.0));

    // Soft studio glow centered slightly left behind motorcycle
    vec2 glowCenter = vec2(-2.2 + uPointer.x * 1.4, -1.5 + uPointer.y * 0.8);
    float halo = exp(-length(vWorldPos.xz - glowCenter) * 0.22);

    vec3 baseCol = vec3(0.55, 0.58, 0.66) * lines;
    vec3 pulseCol = uAccent * (lines * pulse * 1.55 + halo * 0.24);
    vec3 col = (baseCol + pulseCol) * fade;

    float alpha = clamp((lines * 0.85 + halo * 0.22) * fade, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`

const PARTICLE_VERTEX = `
  attribute float aSize;
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScroll;
  varying float vAlpha;
  varying float vTint;

  void main() {
    vec3 p = position;
    float span = 34.0;
    float speed = 0.9 + aSeed * 1.5;
    p.z = mod(p.z + uTime * speed + uScroll * 16.0 + 24.0, span) - 24.0;
    p.y += sin(uTime * 0.6 + aSeed * 12.0) * 0.25;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    float dist = max(-mvPos.z, 1.0);
    gl_PointSize = aSize * uPixelRatio * (52.0 / dist);
    gl_Position = projectionMatrix * mvPos;

    float zFade = smoothstep(-24.0, -14.0, p.z) * (1.0 - smoothstep(4.0, 10.0, p.z));
    vAlpha = zFade * (0.28 + 0.5 * aSeed);
    vTint = step(0.76, aSeed);
  }
`

const PARTICLE_FRAGMENT = `
  uniform vec3 uAccent;
  varying float vAlpha;
  varying float vTint;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.06, d);
    vec3 col = mix(vec3(0.84, 0.87, 0.92), uAccent, vTint);
    gl_FragColor = vec4(col, soft * vAlpha);
  }
`

const HALO_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const HALO_FRAGMENT = `
  uniform vec2 uPointer;
  uniform vec3 uAccent;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - vec2(0.32 + uPointer.x * 0.06, 0.48 + uPointer.y * 0.04);
    p.x *= 1.35;
    float r = length(p);
    float redGlow = exp(-r * r * 5.2) * (0.34 + 0.04 * sin(uTime * 0.9));

    vec2 p2 = vUv - vec2(0.28 - uPointer.x * 0.04, 0.56);
    float slateGlow = exp(-dot(p2, p2) * 3.8) * 0.16;

    vec3 col = uAccent * redGlow + vec3(0.45, 0.52, 0.68) * slateGlow;
    float alpha = clamp(redGlow + slateGlow, 0.0, 0.72);
    gl_FragColor = vec4(col, alpha);
  }
`

export default function HeroWebGLCanvas({ scrollProgressRef }) {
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
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    renderer.setPixelRatio(dpr)
    renderer.setClearColor(0x06070a, 0)

    const canvas = renderer.domElement
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.display = 'block'
    host.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 80)
    camera.position.set(0, 2.55, 8.2)
    camera.lookAt(0, 0.6, -4.5)

    const accent = new THREE.Color('#E01F25')
    const pointerTarget = new THREE.Vector2(0, 0)
    const pointer = new THREE.Vector2(0, 0)

    // 1. Studio atmospheric halo backdrop
    const haloGeo = new THREE.PlaneGeometry(42, 22)
    const haloMat = new THREE.ShaderMaterial({
      vertexShader: HALO_VERTEX,
      fragmentShader: HALO_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPointer: { value: pointer },
        uAccent: { value: accent },
        uTime: { value: 0 },
      },
    })
    const haloMesh = new THREE.Mesh(haloGeo, haloMat)
    haloMesh.position.set(0, 2.6, -15)
    scene.add(haloMesh)

    // 2. Perspective metric studio floor grid
    const gridGeo = new THREE.PlaneGeometry(60, 60, 1, 1)
    gridGeo.rotateX(-Math.PI / 2)
    const gridMat = new THREE.ShaderMaterial({
      vertexShader: GRID_VERTEX,
      fragmentShader: GRID_FRAGMENT,
      transparent: true,
      depthWrite: false,
      extensions: { derivatives: true },
      uniforms: {
        uTime: { value: 0 },
        uPointer: { value: pointer },
        uScroll: { value: 0 },
        uAccent: { value: accent },
      },
    })
    const gridMesh = new THREE.Mesh(gridGeo, gridMat)
    gridMesh.position.set(0, -1.65, -4)
    scene.add(gridMesh)

    // 3. Forward-drifting 3D particle dust
    const count = isMobile ? 110 : 380
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const seeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28
      positions[i * 3 + 1] = Math.random() * 8.5 - 1.2
      positions[i * 3 + 2] = Math.random() * 34 - 24
      sizes[i] = 0.7 + Math.random() * 1.9
      seeds[i] = Math.random()
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    pGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
    const pMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX,
      fragmentShader: PARTICLE_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uScroll: { value: 0 },
        uAccent: { value: accent },
      },
    })
    const points = new THREE.Points(pGeo, pMat)
    scene.add(points)

    const resize = () => {
      const w = host.clientWidth || window.innerWidth
      const h = host.clientHeight || window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(host)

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

    let visible = true
    let rafId = 0
    const clock = new THREE.Clock()

    const renderFrame = (t) => {
      if (contextLost) return
      const s = scrollProgressRef?.current ?? 0
      pointer.lerp(pointerTarget, 0.05)

      gridMat.uniforms.uTime.value = t
      gridMat.uniforms.uScroll.value = s
      haloMat.uniforms.uTime.value = t
      pMat.uniforms.uTime.value = t
      pMat.uniforms.uScroll.value = s

      camera.position.x = pointer.x * 0.65
      camera.position.y = 2.55 + pointer.y * 0.28 + s * 0.65
      camera.position.z = 8.2 - s * 2.2
      camera.lookAt(pointer.x * 0.25, 0.55 - s * 0.45, -4.5)

      renderer.render(scene, camera)
    }

    const tick = () => {
      if (!visible) return
      renderFrame(clock.getElapsedTime())
      rafId = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
        if (visible && !reduced && !rafId) {
          clock.getDelta()
          rafId = requestAnimationFrame(tick)
        } else if (!visible && rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { threshold: 0.01 }
    )
    io.observe(host)

    if (reduced) {
      renderFrame(1.4)
    } else {
      rafId = requestAnimationFrame(tick)
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      io.disconnect()
      ro.disconnect()
      if (!isCoarse) window.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      haloGeo.dispose()
      haloMat.dispose()
      gridGeo.dispose()
      gridMat.dispose()
      pGeo.dispose()
      pMat.dispose()
      renderer.dispose()
      if (canvas.parentNode === host) host.removeChild(canvas)
    }
  }, [scrollProgressRef])

  return <div ref={hostRef} className="hero-webgl" aria-hidden="true" />
}
