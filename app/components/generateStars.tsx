'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function generateStars(count: number, radius: number) {
  const starCoords = [];

    for (let i = 0; i < count; i++) {
      const r = radius * Math.cbrt(Math.random());

      const theta = Math.random() * 2 * Math.PI;

      const phi = Math.acos(2 * Math.random() - 1);

    // Convert spherical coordinates (r, theta, phi) to Cartesian (x, y, z)
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      starCoords.push([x, y, z])
    }

  return (
    starCoords
  );
}

export default function Stars({ count = 5000, radius = 200 }) {
  const pointsRef = useRef(null);

  // Generate star positions once and memoize them
  const starPositions = useMemo(() => {
    const stars = generateStars(count, radius);
    // We need a flat array for BufferGeometry, so we flatten the array of arrays
    return new Float32Array(stars.flat());
  }, [count, radius]); 

    return (
    <points ref={pointsRef}>
      <bufferGeometry>
        {/* Attach the star positions to the 'position' attribute */}
        <bufferAttribute
          attach="attributes-position"
          args={[starPositions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        color="#ffffff"
        sizeAttenuation={true} // Makes distant stars smaller
        transparent={true}
        opacity={0.8}
      />
    </points>
  );

}