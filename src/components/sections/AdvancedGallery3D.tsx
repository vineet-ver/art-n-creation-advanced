"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useScroll, Image, Text, Environment } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

// Sample Artworks to hang in the hallway
const ARTWORKS = [
    { id: 1, url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=800&auto=format&fit=crop", position: [-2, 0, -2], title: "Abstract Emotion" },
    { id: 2, url: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=800&auto=format&fit=crop", position: [2, 0, -5], title: "Monochrome Reality" },
    { id: 3, url: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?q=80&w=800&auto=format&fit=crop", position: [-2, 0, -8], title: "Fluid Dynamics" },
    { id: 4, url: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=800&auto=format&fit=crop", position: [2, 0, -11], title: "Geometric Sunrise" },
    { id: 5, url: "https://images.unsplash.com/photo-1510211100067-27b203c9b7ea?q=80&w=800&auto=format&fit=crop", position: [-2, 0, -14], title: "Nature's Palette" },
    { id: 6, url: "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=800&auto=format&fit=crop", position: [2, 0, -17], title: "Neon Nights" },
];

function Frame({ url, position, title, ...props }: any) {
    const imageRef = useRef<THREE.Mesh>(null);
    const [hovered, hover] = useState(false);

    useFrame((state, delta) => {
        // Smooth hover animation scaling
        if (imageRef.current) {
            imageRef.current.scale.x = THREE.MathUtils.damp(imageRef.current.scale.x, hovered ? 1.1 : 1, 4, delta);
            imageRef.current.scale.y = THREE.MathUtils.damp(imageRef.current.scale.y, hovered ? 1.1 : 1, 4, delta);
        }
    });

    return (
        <group position={position} {...props}>
            <mesh
                onPointerOver={(e) => (e.stopPropagation(), hover(true))}
                onPointerOut={() => hover(false)}
                position={[0, 0, 0]}
            >
                <planeGeometry args={[2.2, 2.6]} />
                <meshStandardMaterial color={hovered ? "#FFD84D" : "#ffffff"} metalness={0.5} roughness={0.1} />
            </mesh>

            <Image
                ref={imageRef as any}
                raycast={() => null}
                position={[0, 0, 0.01]}
                scale={[2, 2.4]}
                url={url}
            />

            <Text
                maxWidth={2}
                anchorX="center"
                anchorY="top"
                position={[0, -1.5, 0]}
                fontSize={0.15}
                color={hovered ? "#FFD84D" : "#ffffff"}
            >
                {title}
            </Text>

            {/* Frame spotlight */}
            <spotLight
                position={[0, 2, 2]}
                intensity={hovered ? 3 : 1}
                color={hovered ? "#FFDF80" : "#ffffff"}
                distance={5}
                angle={0.5}
                penumbra={1}
            />
        </group>
    );
}

function VirtualHallway() {
    const scroll = useScroll() as any;
    const group = useRef<THREE.Group>(null);

    useFrame((state, delta) => {
        // Drive the camera's Z position based on scroll offset
        // offset goes from 0 to 1
        const zOffset = scroll.offset * 20; // Move 20 units deep

        // Smooth camera movement
        state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, 2 - zOffset, 4, delta);

        // Slight camera bobbing
        state.camera.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.05;
    });

    return (
        <group ref={group}>
            {ARTWORKS.map((art) => (
                <Frame
                    key={art.id}
                    url={art.url}
                    position={new THREE.Vector3(...art.position)}
                    title={art.title}
                    // Turn frames to face slightly inwards towards the hallway center
                    rotation={[0, art.position[0] > 0 ? -0.2 : 0.2, 0]}
                />
            ))}
            {/* End of Hallway Wall / Glow */}
            <mesh position={[0, 0, -20]}>
                <planeGeometry args={[10, 10]} />
                <meshBasicMaterial color="#0F0F0F" />
            </mesh>
            <pointLight position={[0, 0, -19]} intensity={5} color="#5A2EA6" distance={10} />
        </group>
    );
}

import { ScrollControls } from "@react-three/drei";

export function AdvancedGallery3D() {
    return (
        <section className="h-[200vh] w-full bg-midnight-black relative overflow-hidden" id="gallery3d">

            <div className="sticky top-0 h-screen w-full">
                <motion.div
                    className="absolute top-10 left-0 w-full text-center z-10 pointer-events-none"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2 drop-shadow-lg">
                        Virtual <span className="text-transparent bg-clip-text bg-gradient-to-r from-creative-orange to-paint-yellow">Exhibition</span>
                    </h2>
                    <p className="text-white/60 text-sm uppercase tracking-widest">Scroll to explore the hallway</p>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent mx-auto mt-4 animate-pulse" />
                </motion.div>

                <div className="absolute inset-0 cursor-crosshair">
                    <Suspense fallback={
                        <div className="w-full h-full flex flex-col items-center justify-center text-white/50 bg-midnight-black">
                            <div className="w-12 h-12 border-2 border-t-creative-orange rounded-full animate-spin mb-4" />
                            <p className="font-heading tracking-widest text-sm uppercase">Loading 3D Experience...</p>
                        </div>
                    }>
                        <Canvas camera={{ position: [0, 0, 2], fov: 60 }} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}>
                            <color attach="background" args={["#0a0a0a"]} />
                            <ambientLight intensity={0.2} />
                            <Environment preset="studio" />

                            <ScrollControls pages={2} damping={0.2}>
                                <VirtualHallway />
                            </ScrollControls>
                        </Canvas>
                    </Suspense>
                </div>

                <div className="absolute bottom-10 left-0 w-full text-center z-10 pointer-events-none opacity-50">
                    <p className="text-xs text-white uppercase tracking-widest">Hover over artworks to view details</p>
                </div>
            </div>
        </section>
    );
}
