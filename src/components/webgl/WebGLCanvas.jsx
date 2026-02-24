import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef, useCallback } from 'react'
import * as THREE from 'three'

/* ── GLSL Shaders ────────────────────────────────────── */

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = `
precision highp float;
uniform float uTime;
uniform vec2 uMouse;
varying vec2 vUv;

// Simplex 2D noise
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                      -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = vUv;
  float t = uTime * 0.06;

  // Mouse influence (subtle warp)
  vec2 mouseInfluence = (uMouse - 0.5) * 0.15;
  vec2 warpedUv = uv + mouseInfluence * smoothstep(0.8, 0.0, length(uv - uMouse));

  // Multi-octave noise layers
  float n1 = snoise(warpedUv * 1.2 + t * 0.4) * 0.5 + 0.5;
  float n2 = snoise(warpedUv * 2.5 - t * 0.3 + 7.0) * 0.5 + 0.5;
  float n3 = snoise(warpedUv * 4.0 + t * 0.2 + 13.0) * 0.5 + 0.5;
  float n4 = snoise(warpedUv * 0.8 - t * 0.15 + 21.0) * 0.5 + 0.5;

  // Rich color palette
  vec3 deepNavy   = vec3(0.028, 0.045, 0.085);
  vec3 masanGreen = vec3(0.0, 0.16, 0.10);
  vec3 deepTeal   = vec3(0.01, 0.10, 0.14);
  vec3 deepPurple = vec3(0.05, 0.015, 0.09);
  vec3 warmGold   = vec3(0.10, 0.07, 0.02);

  // Blend colors using noise
  vec3 color = mix(deepNavy, masanGreen, smoothstep(0.3, 0.7, n1));
  color = mix(color, deepTeal, smoothstep(0.4, 0.8, n2) * 0.6);
  color = mix(color, deepPurple, smoothstep(0.5, 0.9, n3) * 0.35);
  color = mix(color, warmGold, smoothstep(0.6, 0.95, n4) * 0.15);

  // Bright accent streaks (aurora-like)
  float streak1 = smoothstep(0.48, 0.52, snoise(vec2(uv.x * 3.0 + t, uv.y * 0.5)) * 0.5 + 0.5);
  float streak2 = smoothstep(0.49, 0.51, snoise(vec2(uv.x * 2.0 - t * 0.7, uv.y * 0.8 + 5.0)) * 0.5 + 0.5);
  color += vec3(0.0, 0.25, 0.18) * streak1 * 0.12;
  color += vec3(0.15, 0.08, 0.25) * streak2 * 0.08;

  // Vignette
  float vig = 1.0 - length(uv - 0.5) * 0.7;
  vig = smoothstep(0.0, 1.0, vig);
  color *= (0.65 + 0.35 * vig);

  // Subtle grain
  float grain = (fract(sin(dot(uv * 1000.0 + uTime, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.015;
  color += grain;

  gl_FragColor = vec4(color, 1.0);
}
`

/* ── Animated Gradient Background ───────────────────── */

function GradientBackground() {
  const mesh = useRef()
  const mouseRef = useRef(new THREE.Vector2(0.5, 0.5))
  const { viewport } = useThree()

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
  }), [])

  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.elapsedTime
    // Smooth mouse follow
    uniforms.uMouse.value.lerp(mouseRef.current, 0.02)
  })

  const handlePointerMove = useCallback((e) => {
    mouseRef.current.set(
      (e.clientX / window.innerWidth),
      1.0 - (e.clientY / window.innerHeight)
    )
  }, [])

  // Listen to mouse globally
  useMemo(() => {
    const handler = (e) => {
      mouseRef.current.set(
        e.clientX / window.innerWidth,
        1.0 - e.clientY / window.innerHeight
      )
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return (
    <mesh ref={mesh} position={[0, 0, -1]}>
      <planeGeometry args={[viewport.width * 1.2, viewport.height * 1.2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  )
}

/* ── Floating Particles ─────────────────────────────── */

function Particles({ count = 150 }) {
  const points = useRef()

  const { positions, velocities, sizes, opacities } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const opacities = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2
      velocities[i * 3] = (Math.random() - 0.5) * 0.002
      velocities[i * 3 + 1] = Math.random() * 0.003 + 0.001
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.001
      sizes[i] = Math.random() * 3 + 1
      opacities[i] = Math.random() * 0.4 + 0.1
    }
    return { positions, velocities, sizes, opacities }
  }, [count])

  useFrame(({ clock }) => {
    if (!points.current) return
    const pos = points.current.geometry.attributes.position.array
    const t = clock.elapsedTime

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      pos[i3] += velocities[i3] + Math.sin(t * 0.3 + i * 0.5) * 0.001
      pos[i3 + 1] += velocities[i3 + 1] + Math.cos(t * 0.2 + i * 0.3) * 0.0008
      pos[i3 + 2] += velocities[i3 + 2]

      // Wrap around
      if (pos[i3 + 1] > 6) pos[i3 + 1] = -6
      if (pos[i3] > 9) pos[i3] = -9
      if (pos[i3] < -9) pos[i3] = 9
    }
    points.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#00c48a"
        transparent
        opacity={0.35}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/* ── Orb Lights (subtle glowing spheres) ────────────── */

function OrbLight({ position, color, size = 0.3, speed = 0.5 }) {
  const mesh = useRef()
  const startPos = useMemo(() => [...position], [position])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed
    mesh.current.position.x = startPos[0] + Math.sin(t) * 0.8
    mesh.current.position.y = startPos[1] + Math.cos(t * 0.7) * 0.5
    mesh.current.material.opacity = 0.12 + Math.sin(t * 1.5) * 0.04
  })

  return (
    <mesh ref={mesh} position={position}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.12}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  )
}

/* ── Main WebGL Canvas ──────────────────────────────── */

export default function WebGLCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
      }}
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 1.5]}
    >
      <GradientBackground />
      <Particles count={120} />
      <OrbLight position={[-4, 2, -3]} color="#00614a" size={1.5} speed={0.3} />
      <OrbLight position={[5, -1, -4]} color="#1a365d" size={2.0} speed={0.2} />
      <OrbLight position={[0, 3, -3]} color="#2d1b4e" size={1.2} speed={0.4} />
      <OrbLight position={[-3, -3, -2]} color="#0d4a3a" size={1.0} speed={0.35} />
    </Canvas>
  )
}
