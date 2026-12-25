import React, { Suspense, useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function SpiderEmblem3D({ colors, isMobile }) {
  const groupRef = useRef();
  const ringOuterRef = useRef();
  const ringInnerRef = useRef();
  const ringTiltRef = useRef();
  const legsRef = useRef([]);

  const primaryColor = useMemo(() => new THREE.Color(colors.primary), [colors.primary]);
  const secondaryColor = useMemo(() => new THREE.Color(colors.secondary), [colors.secondary]);
  const accentColor = useMemo(() => new THREE.Color(colors.accent), [colors.accent]);
  const bodyColor = useMemo(
    () => new THREE.Color(colors.isLight ? '#1e293b' : '#0b0e18'),
    [colors.isLight]
  );

  const legConfigs = useMemo(
    () => [
      { side: -1, y: 0.34, reach: 1.45, drop: 0.95, phase: 0 },
      { side: 1, y: 0.34, reach: 1.45, drop: 0.95, phase: 0.4 },
      { side: -1, y: 0.14, reach: 1.62, drop: 0.52, phase: 0.9 },
      { side: 1, y: 0.14, reach: 1.62, drop: 0.52, phase: 1.3 },
      { side: -1, y: -0.1, reach: 1.55, drop: -0.58, phase: 1.8 },
      { side: 1, y: -0.1, reach: 1.55, drop: -0.58, phase: 2.2 },
      { side: -1, y: -0.32, reach: 1.35, drop: -1.18, phase: 2.7 },
      { side: 1, y: -0.32, reach: 1.35, drop: -1.18, phase: 3.1 },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const scrollRatio =
      typeof window !== 'undefined'
        ? Math.min(window.scrollY / Math.max(window.innerHeight * 3, 1), 1)
        : 0;

    if (groupRef.current) {
      const targetX = isMobile ? 0 : 2.35 - scrollRatio * 0.6;
      const targetY = isMobile ? 0.4 : 0.05 + Math.sin(t * 1.1) * 0.08;
      const targetRotY = state.pointer.x * 0.5 + scrollRatio * Math.PI * 0.55;
      const targetRotX = -state.pointer.y * 0.32 + Math.cos(t * 0.8) * 0.06;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.06);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.06);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.07);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.07);
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z = t * 0.32;
      ringOuterRef.current.rotation.x = Math.sin(t * 0.4) * 0.28;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z = -t * 0.48;
      ringInnerRef.current.rotation.y = Math.cos(t * 0.45) * 0.35;
    }
    if (ringTiltRef.current) {
      ringTiltRef.current.rotation.x = t * 0.38;
      ringTiltRef.current.rotation.y = t * 0.25;
    }

    legsRef.current.forEach((legGroup, idx) => {
      if (!legGroup) return;
      const cfg = legConfigs[idx];
      legGroup.rotation.z = Math.sin(t * 2.0 + cfg.phase) * 0.042 * cfg.side;
    });
  });

  return (
    <group ref={groupRef} scale={isMobile ? 0.65 : 0.98}>
      <Float speed={2.0} rotationIntensity={0.16} floatIntensity={0.3}>
        {/* Abdomen */}
        <group position={[0, -0.36, 0]}>
          <mesh scale={[0.58, 0.85, 0.36]}>
            <octahedronGeometry args={[0.78, 0]} />
            <meshStandardMaterial
              color={bodyColor}
              emissive={primaryColor}
              emissiveIntensity={colors.isLight ? 0.22 : 0.38}
              metalness={0.8}
              roughness={0.25}
              flatShading
            />
          </mesh>
          <mesh position={[-0.03, 0.015, 0.02]} scale={[0.61, 0.88, 0.39]}>
            <octahedronGeometry args={[0.79, 0]} />
            <meshBasicMaterial color={primaryColor} wireframe transparent opacity={0.82} />
          </mesh>
          <mesh position={[0.03, -0.015, -0.02]} scale={[0.61, 0.88, 0.39]}>
            <octahedronGeometry args={[0.79, 0]} />
            <meshBasicMaterial color={secondaryColor} wireframe transparent opacity={0.68} />
          </mesh>
        </group>

        {/* Head & Mask Eyes */}
        <group position={[0, 0.38, 0.05]}>
          <mesh scale={[0.46, 0.5, 0.34]}>
            <octahedronGeometry args={[0.65, 0]} />
            <meshStandardMaterial
              color={bodyColor}
              emissive={secondaryColor}
              emissiveIntensity={colors.isLight ? 0.25 : 0.42}
              metalness={0.8}
              roughness={0.2}
              flatShading
            />
          </mesh>
          <mesh scale={[0.5, 0.54, 0.38]}>
            <octahedronGeometry args={[0.66, 0]} />
            <meshBasicMaterial color={primaryColor} wireframe />
          </mesh>

          <mesh position={[-0.14, 0.03, 0.23]} rotation={[0, 0, -0.35]}>
            <coneGeometry args={[0.085, 0.24, 3]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.14, 0.03, 0.23]} rotation={[0, 0, 0.35]}>
            <coneGeometry args={[0.085, 0.24, 3]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* 8 Articulated Legs */}
        {legConfigs.map((leg, i) => {
          const jointX = leg.side * (leg.reach * 0.56);
          const jointY = leg.y + (leg.drop > 0 ? 0.42 : -0.22);
          const tipX = leg.side * (leg.reach * 0.88);
          const tipY = leg.y + leg.drop;

          const seg1Start = new THREE.Vector3(leg.side * 0.26, leg.y, 0);
          const seg1End = new THREE.Vector3(jointX, jointY, 0.08);
          const seg2End = new THREE.Vector3(tipX, tipY, -0.05);

          const mid1 = seg1Start.clone().add(seg1End).multiplyScalar(0.5);
          const len1 = seg1Start.distanceTo(seg1End);
          const ang1 = Math.atan2(seg1End.y - seg1Start.y, seg1End.x - seg1Start.x);

          const mid2 = seg1End.clone().add(seg2End).multiplyScalar(0.5);
          const len2 = seg1End.distanceTo(seg2End);
          const ang2 = Math.atan2(seg2End.y - seg1End.y, seg2End.x - seg1End.x);

          return (
            <group key={i} ref={(el) => (legsRef.current[i] = el)}>
              <mesh position={[mid1.x, mid1.y, mid1.z]} rotation={[0, 0, ang1 - Math.PI / 2]}>
                <cylinderGeometry args={[0.032, 0.048, len1, 6]} />
                <meshStandardMaterial
                  color={bodyColor}
                  emissive={primaryColor}
                  emissiveIntensity={colors.isLight ? 0.45 : 0.7}
                  metalness={0.8}
                  roughness={0.2}
                />
              </mesh>
              <mesh position={[jointX, jointY, 0.08]}>
                <octahedronGeometry args={[0.065, 0]} />
                <meshBasicMaterial color={i % 2 === 0 ? secondaryColor : accentColor} />
              </mesh>
              <mesh position={[mid2.x, mid2.y, mid2.z]} rotation={[0, 0, ang2 - Math.PI / 2]}>
                <coneGeometry args={[0.038, len2, 5]} />
                <meshStandardMaterial
                  color={bodyColor}
                  emissive={i % 2 === 0 ? primaryColor : secondaryColor}
                  emissiveIntensity={colors.isLight ? 0.55 : 0.85}
                  metalness={0.85}
                  roughness={0.18}
                />
              </mesh>
            </group>
          );
        })}

        {/* Gyroscope Rings */}
        <mesh ref={ringOuterRef}>
          <torusGeometry args={[2.12, 0.018, 12, 90]} />
          <meshBasicMaterial
            color={primaryColor}
            transparent
            opacity={colors.isLight ? 0.45 : 0.7}
          />
        </mesh>

        <mesh ref={ringInnerRef} rotation={[0.45, 0.3, 0]}>
          <torusGeometry args={[1.8, 0.014, 12, 80]} />
          <meshBasicMaterial
            color={secondaryColor}
            transparent
            opacity={colors.isLight ? 0.45 : 0.65}
          />
        </mesh>

        <mesh ref={ringTiltRef} rotation={[1.1, -0.5, 0.2]}>
          <torusGeometry args={[2.42, 0.01, 8, 64]} />
          <meshBasicMaterial
            color={accentColor}
            transparent
            opacity={colors.isLight ? 0.4 : 0.35}
          />
        </mesh>
      </Float>
    </group>
  );
}

function WebNetworkLattice({ colors, isMobile }) {
  const webGroupRef = useRef();
  const spokes = isMobile ? 10 : 14;
  const rings = isMobile ? 4 : 6;
  const maxRadius = 6.8;

  const { lineGeometry, nodePositions } = useMemo(() => {
    const points = [];
    const nodes = [];

    for (let s = 0; s < spokes; s++) {
      const angle = (s / spokes) * Math.PI * 2;
      points.push(0, 0, -1.6);
      points.push(Math.cos(angle) * maxRadius, Math.sin(angle) * maxRadius, -2.4);
    }

    for (let r = 1; r <= rings; r++) {
      const radius = (r / rings) * maxRadius;
      const zDepth = -1.6 - (r / rings) * 0.85;
      for (let s = 0; s < spokes; s++) {
        const a1 = (s / spokes) * Math.PI * 2;
        const a2 = ((s + 1) / spokes) * Math.PI * 2;
        const x1 = Math.cos(a1) * radius;
        const y1 = Math.sin(a1) * radius;
        const x2 = Math.cos(a2) * radius;
        const y2 = Math.sin(a2) * radius;

        points.push(x1, y1, zDepth, x2, y2, zDepth);

        if ((r + s) % 2 === 0 && r < rings) {
          nodes.push([x1, y1, zDepth]);
        }
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    return { lineGeometry: geometry, nodePositions: nodes };
  }, [spokes, rings]);

  useFrame((state) => {
    if (!webGroupRef.current) return;
    const t = state.clock.getElapsedTime();
    webGroupRef.current.rotation.z = t * 0.022;
    webGroupRef.current.position.x = THREE.MathUtils.lerp(
      webGroupRef.current.position.x,
      state.pointer.x * 0.6,
      0.04
    );
    webGroupRef.current.position.y = THREE.MathUtils.lerp(
      webGroupRef.current.position.y,
      state.pointer.y * 0.42,
      0.04
    );
  });

  return (
    <group ref={webGroupRef} position={[isMobile ? 0 : 1.7, 0, -1.2]}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          color={colors.isLight ? '#334155' : colors.secondary}
          transparent
          opacity={colors.isLight ? 0.13 : 0.15}
        />
      </lineSegments>

      {nodePositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial
            color={idx % 3 === 0 ? colors.primary : idx % 3 === 1 ? colors.secondary : colors.accent}
            transparent
            opacity={colors.isLight ? 0.55 : 0.72}
          />
        </mesh>
      ))}
    </group>
  );
}

function SceneRig({ colors, isMobile }) {
  const { camera } = useThree();

  useFrame((state) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 0.25, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, state.pointer.y * 0.18, 0.05);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={colors.isLight ? 1.15 : 0.68} />
      <pointLight position={[4, 3, 4]} intensity={2.4} color={colors.primary} />
      <pointLight position={[-4, -2, 3]} intensity={2.0} color={colors.secondary} />
      <pointLight position={[0, 4, -2]} intensity={1.1} color={colors.accent} />

      <WebNetworkLattice colors={colors} isMobile={isMobile} />
      <SpiderEmblem3D colors={colors} isMobile={isMobile} />

      <Sparkles
        count={isMobile ? 32 : 70}
        scale={[12, 8, 6]}
        size={2.4}
        speed={0.4}
        opacity={colors.isLight ? 0.45 : 0.72}
        color={colors.primary}
      />
      <Sparkles
        count={isMobile ? 28 : 60}
        scale={[12, 8, 6]}
        size={2.0}
        speed={0.32}
        opacity={colors.isLight ? 0.4 : 0.65}
        color={colors.secondary}
      />
    </>
  );
}

export default function SpiderVerseCanvas({ dimension }) {
  const [isMobile, setIsMobile] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 1024);
    checkViewport();
    window.addEventListener('resize', checkViewport);

    try {
      const canvas = document.createElement('canvas');
      const ok = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
      setWebglSupported(ok);
    } catch {
      setWebglSupported(false);
    }

    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  if (!webglSupported) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-0 transition-opacity duration-300 ${
        isMobile ? 'opacity-30' : 'opacity-90'
      }`}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.7], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <SceneRig colors={dimension} isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
}
