import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleField = () => {
    const ref = useRef<THREE.Points>(null!);

    // Generate random positions for particles
    const sphere = useMemo(() => {
        const count = 3000;
        const positions = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
        }
        return positions;
    }, []);

    useFrame((state) => {
        const { mouse } = state;
        // Slow rotation
        if (ref.current) {
            ref.current.rotation.x += 0.0005;
            ref.current.rotation.y += 0.0003;

            // React to mouse
            ref.current.rotation.x += mouse.y * 0.001;
            ref.current.rotation.y += mouse.x * 0.001;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#10b981"
                    size={0.008}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </Points>
        </group>
    );
};

const Scene3D: React.FC = () => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Canvas camera={{ position: [0, 0, 1] }}>
                <color attach="background" args={['#030406']} />
                <ambientLight intensity={0.5} />
                <ParticleField />
            </Canvas>
        </div>
    );
};

export default Scene3D;
