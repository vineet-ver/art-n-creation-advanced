"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function PaintSplashes() {
    const group = useRef<THREE.Group>(null);
    const mousePosition = useRef({ x: 0, y: 0 });

    const particlesCount = 200;

    // Generate random positions, colors and sizes for splash particles
    const particles = useMemo(() => {
        const temp = [];
        const colors = [
            new THREE.Color("#5A2EA6"), // Deep Purple
            new THREE.Color("#FF6A00"), // Creative Orange
            new THREE.Color("#FFD84D"), // Paint Yellow
            new THREE.Color("#4DA8FF")  // Sky Blue
        ];

        for (let i = 0; i < particlesCount; i++) {
            const x = (Math.random() - 0.5) * 20;
            const y = (Math.random() - 0.5) * 20;
            const z = (Math.random() - 0.5) * 10 - 5;

            // Particles have target positions they float towards
            temp.push({
                position: new THREE.Vector3(x, y, z),
                origin: new THREE.Vector3(x, y, z),
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 0.8 + 0.2, // 0.2 to 1.0
                speed: Math.random() * 0.02 + 0.01,
                offset: Math.random() * Math.PI * 2
            });
        }
        return temp;
    }, []);

    // Track mouse movement
    if (typeof window !== "undefined") {
        window.addEventListener("mousemove", (e) => {
            mousePosition.current = {
                x: (e.clientX / window.innerWidth) * 2 - 1,
                y: -(e.clientY / window.innerHeight) * 2 + 1
            };
        });
    }

    // Animation loop (WebGL 60fps)
    useFrame((state) => {
        const time = state.clock.getElapsedTime();

        // Gentle rotation of the entire group
        if (group.current) {
            group.current.rotation.y = Math.sin(time * 0.1) * 0.1;
            group.current.rotation.x = Math.cos(time * 0.1) * 0.1;

            // Mouse parallax effect
            group.current.position.x += (mousePosition.current.x * 2 - group.current.position.x) * 0.05;
            group.current.position.y += (mousePosition.current.y * 2 - group.current.position.y) * 0.05;
        }
    });

    return (
        <group ref={group}>
            {particles.map((data, i) => (
                <FloatingParticle key={i} data={data} index={i} />
            ))}

            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
            <pointLight position={[-10, -10, -10]} intensity={2} color="#FF6A00" />
            <pointLight position={[10, -10, 10]} intensity={2} color="#5A2EA6" />
        </group>
    );
}

function FloatingParticle({ data, index }: { data: any, index: number }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        const time = state.clock.getElapsedTime();

        // Complex floating sine wave motion
        meshRef.current.position.y = data.origin.y + Math.sin(time + index) * 0.5;
        meshRef.current.position.x = data.origin.x + Math.cos(time * 0.8 + index) * 0.3;

        // Slow rotation
        meshRef.current.rotation.x = time * data.speed;
        meshRef.current.rotation.y = time * data.speed;
    });

    // We use a rugged sphere to simulate a blob of paint
    return (
        <mesh ref={meshRef} position={data.origin} castShadow receiveShadow>
            <icosahedronGeometry args={[data.size, 1]} />
            <meshStandardMaterial
                color={data.color}
                roughness={0.2}
                metalness={0.1}
            />
        </mesh>
    );
}
