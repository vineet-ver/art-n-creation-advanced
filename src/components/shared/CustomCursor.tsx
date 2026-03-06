"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Particle {
    id: number;
    x: number;
    y: number;
    color: string;
    size: number;
}

const COLORS = ["#5A2EA6", "#FF6A00", "#FFD84D", "#4DA8FF"];

export function CustomCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [particles, setParticles] = useState<Particle[]>([]);
    const [splatters, setSplatters] = useState<Particle[]>([]);
    const particleIdCounter = useRef(0);

    // Track mouse and emit trail
    useEffect(() => {
        let lastTrailTime = 0;

        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });

            // Create trail particle every 50ms while moving
            const now = Date.now();
            if (now - lastTrailTime > 50) {
                const newParticle = {
                    id: particleIdCounter.current++,
                    x: e.clientX,
                    y: e.clientY,
                    color: COLORS[Math.floor(Math.random() * COLORS.length)],
                    size: Math.random() * 8 + 4, // 4px to 12px
                };

                setParticles((prev) => [...prev.slice(-15), newParticle]); // keep max 15 particles
                lastTrailTime = now;
            }
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName.toLowerCase() === "a" ||
                target.tagName.toLowerCase() === "button" ||
                target.closest("a") ||
                target.closest("button")
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        const handleClick = (e: MouseEvent) => {
            // Generate burst of splatters on click
            const burst = Array.from({ length: 8 }).map(() => ({
                id: particleIdCounter.current++,
                x: e.clientX + (Math.random() - 0.5) * 60,
                y: e.clientY + (Math.random() - 0.5) * 60,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                size: Math.random() * 15 + 5,
            }));

            setSplatters((prev) => [...prev, ...burst]);

            // Clean up splatters after animation
            setTimeout(() => {
                setSplatters((prev) => prev.filter(p => !burst.includes(p)));
            }, 800);
        };

        window.addEventListener("mousemove", updateMousePosition);
        window.addEventListener("mouseover", handleMouseOver);
        window.addEventListener("mousedown", handleClick);

        // Cleanup aging trail particles
        const cleanupInterval = setInterval(() => {
            setParticles((prev) => prev.slice(1));
        }, 100);

        return () => {
            window.removeEventListener("mousemove", updateMousePosition);
            window.removeEventListener("mouseover", handleMouseOver);
            window.removeEventListener("mousedown", handleClick);
            clearInterval(cleanupInterval);
        };
    }, []);

    // Don't render cursor on mobile devices
    if (typeof window !== "undefined" && window.innerWidth < 768) {
        return null;
    }

    return (
        <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
            {/* Trail Particles */}
            <AnimatePresence>
                {particles.map((p) => (
                    <motion.div
                        key={`trail-${p.id}`}
                        initial={{ opacity: 0.8, scale: 1, x: p.x - p.size / 2, y: p.y - p.size / 2 }}
                        animate={{ opacity: 0, scale: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="absolute rounded-full"
                        style={{
                            width: p.size,
                            height: p.size,
                            backgroundColor: p.color,
                        }}
                    />
                ))}
            </AnimatePresence>

            {/* Click Splatters */}
            <AnimatePresence>
                {splatters.map((p) => (
                    <motion.div
                        key={`splat-${p.id}`}
                        initial={{ opacity: 1, scale: 0, x: mousePosition.x - p.size / 2, y: mousePosition.y - p.size / 2 }}
                        animate={{ opacity: 0, scale: 1.5, x: p.x - p.size / 2, y: p.y - p.size / 2 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="absolute rounded-full"
                        style={{
                            width: p.size,
                            height: p.size,
                            backgroundColor: p.color,
                        }}
                    />
                ))}
            </AnimatePresence>

            {/* Main Brush Tip */}
            <motion.div
                className="absolute w-5 h-5 bg-deep-purple rounded-full mix-blend-difference"
                animate={{
                    x: mousePosition.x - 10,
                    y: mousePosition.y - 10,
                    scale: isHovering ? 2.5 : 1,
                }}
                transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 28,
                    mass: 0.5,
                }}
            />
            {/* Outer Reticle */}
            <motion.div
                className="absolute w-12 h-12 border-2 border-creative-orange rounded-full opacity-50"
                animate={{
                    x: mousePosition.x - 24,
                    y: mousePosition.y - 24,
                    scale: isHovering ? 1.2 : 0.8,
                    rotate: isHovering ? 90 : 0
                }}
                transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                    mass: 0.8,
                }}
            />
        </div>
    );
}
