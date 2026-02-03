import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const StarField: React.FC = () => {
    const meshRef = useRef<THREE.Points>(null!);
    const count = 5000;
    const speedRef = useRef(0.8);

    const texture = useMemo(() => {
        const canvas = document.createElement('canvas');
        canvas.width = 64; canvas.height = 64;
        const ctx = canvas.getContext('2d')!;
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, 'white');
        gradient.addColorStop(0.2, 'rgba(255,255,255,0.8)');
        gradient.addColorStop(0.5, 'rgba(255,255,255,0.1)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(32, 4); ctx.lineTo(60, 32); ctx.lineTo(32, 60); ctx.lineTo(4, 32);
        ctx.closePath(); ctx.fill();
        return new THREE.CanvasTexture(canvas);
    }, []);

    const positions = useMemo(() => {
        const p = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            p[i * 3] = (Math.random() - 0.5) * 1000;
            p[i * 3 + 1] = (Math.random() - 0.5) * 1000;
            p[i * 3 + 2] = Math.random() * 1000 - 500;
        }
        return p;
    }, []);

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => speedRef.current -= e.deltaY * 0.015;
        window.addEventListener('wheel', handleWheel);
        return () => window.removeEventListener('wheel', handleWheel);
    }, []);

    useFrame((state) => {
        const posAttr = meshRef.current.geometry.attributes.position;
        speedRef.current *= 0.95; // Friction
        const currentSpeed = 0.8 + speedRef.current;

        for (let i = 0; i < count; i++) {
            let z = posAttr.getZ(i);
            z += currentSpeed;
            if (z > 500) z = -500;
            if (z < -500) z = 500;
            posAttr.setZ(i, z);
        }
        posAttr.needsUpdate = true;

        // Mouse Parallax
        state.camera.position.x += (state.mouse.x * 1.5 - state.camera.position.x) * 0.05;
        state.camera.position.y += (state.mouse.y * 1.5 - state.camera.position.y) * 0.05;
        state.camera.lookAt(0, 0, 0);
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                    args={[positions, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                map={texture}
                size={2.8}
                transparent
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    );
};

export default StarField;