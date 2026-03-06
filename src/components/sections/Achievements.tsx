"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import { Award, Users, Palette, Calendar } from "lucide-react";
import CountUp from "react-countup";

export function Achievements() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const stats = [
        { id: 1, label: "Students Trained", value: 500, suffix: "+", icon: <Users className="w-8 h-8 text-creative-orange" /> },
        { id: 2, label: "Art Competitions Won", value: 100, suffix: "+", icon: <Award className="w-8 h-8 text-paint-yellow" /> },
        { id: 3, label: "Years Experience", value: 10, suffix: "+", icon: <Calendar className="w-8 h-8 text-sky-blue" /> },
        { id: 4, label: "Artworks Created", value: 5000, suffix: "+", icon: <Palette className="w-8 h-8 text-deep-purple" /> },
    ];

    return (
        <section className="py-20 bg-deep-purple relative overflow-hidden" ref={ref}>
            <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-white/20">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="flex flex-col items-center text-center px-4"
                        >
                            <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6 shadow-lg">
                                {stat.icon}
                            </div>
                            <h3 className="text-4xl md:text-5xl font-heading font-black text-white mb-2 tracking-tight">
                                {isInView ? <CountUp end={stat.value} duration={3} separator="," /> : "0"}
                                <span className="text-creative-orange">{stat.suffix}</span>
                            </h3>
                            <p className="text-white/70 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
