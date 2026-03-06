"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Brush, Sparkles } from "lucide-react";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export function StorytellingScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLDivElement>(null);
    const text1Ref = useRef<HTMLHeadingElement>(null);
    const text2Ref = useRef<HTMLHeadingElement>(null);
    const text3Ref = useRef<HTMLHeadingElement>(null);
    const brushRef = useRef<HTMLDivElement>(null);
    const paintingRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Cinematic GSAP ScrollTrigger timeline
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "+=3000", // 3000px of scrolling
                scrub: 1, // Smooth scrubbing
                pin: true, // Pin the container
                anticipatePin: 1
            }
        });

        // Scene 1: Brush enters and text 1 fades in
        tl.to(brushRef.current, { x: "40vw", y: "30vh", rotation: 45, duration: 2, ease: "power2.out" })
            .fromTo(text1Ref.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 }, "-=1.5")

        // Scene 2: Brush paints a stroke, text 1 fades out, painting begins to reveal
        tl.to(brushRef.current, { x: "60vw", y: "70vh", rotation: -15, duration: 3, ease: "sine.inOut" })
            .to(paintingRef.current, { clipPath: "circle(40% at 50% 50%)", duration: 3 }, "-=3")
            .to(text1Ref.current, { opacity: 0, y: -50, duration: 1 }, "-=3")
            .fromTo(text2Ref.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1 }, "-=1")

        // Scene 3: Brush leaves, painting reveals fully, text 3 appears
        tl.to(brushRef.current, { x: "120vw", y: "100vh", rotation: 90, duration: 2, ease: "power2.in" })
            .to(paintingRef.current, { clipPath: "circle(100% at 50% 50%)", borderRadius: "2rem", duration: 2 }, "-=2")
            .to(text2Ref.current, { opacity: 0, y: -50, duration: 1 }, "-=2")
            .fromTo(text3Ref.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1 }, "-=1");

        return () => {
            tl.kill();
            ScrollTrigger.getAll().forEach(st => st.kill());
        };
    }, []);

    return (
        <section ref={containerRef} className="h-screen w-full bg-midnight-black relative overflow-hidden flex items-center justify-center">

            {/* The giant virtual canvas space */}
            <div ref={canvasRef} className="absolute inset-0 z-0 flex items-center justify-center p-10 md:p-20">
                <div
                    ref={paintingRef}
                    className="w-full h-full max-w-6xl max-h-[80vh] relative shadow-2xl"
                    style={{
                        clipPath: "circle(0% at 50% 50%)", // Starts completely hidden
                        backgroundImage: "url('https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?q=80&w=2000&auto=format&fit=crop')",
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}
                >
                    <div className="absolute inset-0 bg-black/30" />
                </div>
            </div>

            {/* The animated painting brush */}
            <div
                ref={brushRef}
                className="absolute top-[-20%] left-[-20%] z-20 w-32 h-32 md:w-48 md:h-48 drop-shadow-2xl"
                style={{ transformOrigin: "bottom left" }}
            >
                <div className="relative w-full h-full bg-soft-cream/10 rounded-full backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[0_0_50px_rgba(255,106,0,0.5)]">
                    <Brush className="w-16 h-16 md:w-24 md:h-24 text-creative-orange transform -rotate-45" />
                    {/* Paint dripping particle effect on brush */}
                    <div className="absolute bottom-4 right-4 w-4 h-4 bg-paint-yellow rounded-full animate-ping" />
                </div>
            </div>

            {/* Typographical Story Sequence */}
            <div className="relative z-30 text-center text-white max-w-4xl px-4 pointer-events-none">
                <h2
                    ref={text1Ref}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-5xl md:text-7xl font-heading font-bold opacity-0"
                >
                    Every Masterpiece
                </h2>

                <h2
                    ref={text2Ref}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-5xl md:text-7xl font-heading font-bold opacity-0"
                >
                    Starts With A Single Stroke
                </h2>

                <div
                    ref={text3Ref}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex flex-col items-center opacity-0"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 mb-6 shadow-xl">
                        <Sparkles className="w-5 h-5 text-paint-yellow" />
                        <span className="text-sm font-bold uppercase tracking-wider">Discover Your Potential</span>
                    </div>
                    <h2 className="text-6xl md:text-8xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-soft-cream to-paint-yellow drop-shadow-2xl">
                        Become An Artist
                    </h2>
                </div>
            </div>

        </section>
    );
}
