import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

const Centerpiece3D: React.FC = () => {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const { mouse, clock } = state;
        if (meshRef.current) {
            // Gentle rotation
            meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.3) * 0.2;
            meshRef.current.rotation.y = Math.cos(clock.getElapsedTime() * 0.3) * 0.2;

            // Look at mouse (subtle)
            meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, mouse.x * 0.5, 0.1);
            meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, mouse.y * 0.5, 0.1);
        }
    });

    return (
        <Float speed={4} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={meshRef} scale={1.5}>
                <torusKnotGeometry args={[1, 0.3, 128, 32]} />
                <MeshDistortMaterial
                    color="#10b981"
                    speed={3}
                    distort={0.4}
                    radius={1}
                    metalness={0.8}
                    roughness={0.1}
                    transparent
                    opacity={0.6}
                />
            </mesh>
        </Float>
    );
};

export default Centerpiece3D;
