"use client";

import { Canvas } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import Stars from "./components/generateStars";

const sunPosition = [40, 40, 0]

function PlanetModel() {
  const gltf = useGLTF("/textures/planet.glb");

  return <primitive object={gltf.scene} />;
}

function Sun() {
  return (
    <mesh position={[100,100,0]}>
      <pointLight color="yellow" intensity={2} />
      <sphereGeometry args={[3, 32, 32]} />
      <meshStandardMaterial emissive="yellow" />
</mesh>
  )
}



export default function Homepage() {
  return (
    <div className="w-screen h-screen bg-black">
      <Canvas camera={{ position: [0, 0, 10] }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[100, 100, 0]} />

        <PlanetModel />
        <Sun />
        <Stars />
        <OrbitControls />
      </Canvas>
    </div>
  );
}
