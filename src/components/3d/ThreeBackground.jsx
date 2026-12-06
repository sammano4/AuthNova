import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sphere } from "@react-three/drei";
import { useRef } from "react";

const FloatingSphere = ({
  position,
  size,
  color,
  speed,
}) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.x =
      state.clock.elapsedTime * speed;

    meshRef.current.rotation.y =
      state.clock.elapsedTime * speed * 0.8;
  });

  return (
    <Float
      speed={speed}
      rotationIntensity={1.5}
      floatIntensity={2}
    >
      <Sphere
        ref={meshRef}
        args={[size, 32, 32]}
        position={position}
      >
        <meshPhysicalMaterial
          color={color}
          transparent
          opacity={0.65}
          roughness={0.15}
          metalness={0.25}
          transmission={0.2}
        />
      </Sphere>
    </Float>
  );
};

const ThreeBackground = () => {
  return (
    <div className="three-background">
      <Canvas
        camera={{
          position: [0, 0, 8],
          fov: 45,
        }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={2} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={3}
        />

        <pointLight
          position={[-5, -3, 4]}
          intensity={4}
          color="#ff6b5f"
        />

        <FloatingSphere
          position={[-3.5, 1.8, 0]}
          size={0.8}
          color="#ff6b5f"
          speed={0.6}
        />

        <FloatingSphere
          position={[3.5, 1.5, -1]}
          size={1.1}
          color="#ffb3a7"
          speed={1}
        />

        <FloatingSphere
          position={[3, -2, 0]}
          size={0.6}
          color="#cd1c18"
          speed={1}
        />

        <FloatingSphere
          position={[-3, -2, -1]}
          size={0.5}
          color="#ff8f7f"
          speed={1}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1}
        />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;