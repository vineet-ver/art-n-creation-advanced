"use client";

import { motion } from "framer-motion";
import { ArrowRight, Brush } from "lucide-react";
import Link from "next/link";

import { Canvas } from "@react-three/fiber";
import { PaintSplashes } from "./Scene3D";

export function Hero() {
    return (
        <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-soft-cream pt-20">
            {/* 3D WebGL Background Canvas */}
            <div className="absolute inset-0 pointer-events-none z-0 opacity-80">
                <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
                    <PaintSplashes />
                </Canvas>
            </div>
            {/* Soft falloff gradient over the 3D scene to ensure text legibility */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-soft-cream/40 via-transparent to-soft-cream" />

            <div className="container relative z-10 mx-auto px-4 md:px-8 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white backdrop-blur-sm mb-8 shadow-sm"
                >
                    <Brush className="w-4 h-4 text-deep-purple" />
                    <span className="text-sm font-medium text-midnight-black">
                        Trusted by 300+ students in Mayur Vihar
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold text-midnight-black tracking-tight mb-6 max-w-5xl leading-tight"
                >
                    Unleash <span className="text-transparent bg-clip-text bg-gradient-to-r from-deep-purple to-creative-orange">Creativity</span> Through Art
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="text-lg md:text-2xl text-midnight-black/80 max-w-3xl mb-12 font-medium"
                >
                    Drawing • Painting • Crafts • Creative Learning for Kids & Beginners
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
                >
                    <Link
                        href="#courses"
                        className="w-full sm:w-auto px-8 py-4 bg-deep-purple text-white rounded-full font-semibold text-lg flex items-center justify-center gap-2 hover:bg-midnight-black transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 group"
                    >
                        Enroll Now
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                        href="#demo"
                        className="w-full sm:w-auto px-8 py-4 bg-white text-midnight-black border-2 border-transparent hover:border-deep-purple rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                    >
                        Book Free Demo Class
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
