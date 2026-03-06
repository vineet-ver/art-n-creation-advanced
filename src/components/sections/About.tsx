"use client";

import { motion } from "framer-motion";
import { Palette, Heart, Users, Star } from "lucide-react";

export function About() {
    return (
        <section id="about" className="py-24 bg-white relative overflow-hidden">
            {/* Decorative element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-paint-yellow/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-deep-purple/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Images / Visuals */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                            {/* Fallback color if image fails, though we will try to use an unsplash image for premium feel */}
                            <div className="absolute inset-0 bg-soft-grey mix-blend-multiply" />
                            <img
                                src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2071&auto=format&fit=crop"
                                alt="Artist painting on canvas"
                                className="w-full h-full object-cover rounded-3xl"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-midnight-black/60 to-transparent" />
                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl">
                                    <p className="font-quote text-2xl text-deep-purple italic font-semibold leading-snug">
                                        "Every child is an artist. The problem is how to remain an artist once we grow up."
                                    </p>
                                    <p className="text-midnight-black/60 font-medium mt-3 text-sm">— Pablo Picasso</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -top-8 -right-8 bg-creative-orange text-white p-6 rounded-3xl shadow-xl flex flex-col items-center justify-center aspect-square"
                        >
                            <Star className="w-8 h-8 mb-2 fill-white" />
                            <span className="font-bold text-3xl font-heading leading-none">10+</span>
                            <span className="text-sm font-medium mt-1">Years Exp.</span>
                        </motion.div>
                    </motion.div>

                    {/* Right: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-deep-purple/10 mb-6">
                            <span className="w-2 h-2 rounded-full bg-deep-purple animate-pulse" />
                            <span className="text-sm font-bold text-deep-purple uppercase tracking-wider">About Art 'n' Creation</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-black mb-6 leading-tight">
                            Nurturing Creativity in a Premium Studio Environment
                        </h2>

                        <p className="text-lg text-midnight-black/70 mb-8 leading-relaxed">
                            At Art 'n' Creation, we believe that art is not just a skill—it's a way of expressing your inner voice. Located in the heart of Mayur Vihar Phase-2, our premium art academy is dedicated to helping children and adults discover their hidden talents through guided, hands-on learning.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-paint-yellow/20 flex items-center justify-center shrink-0">
                                    <Palette className="w-6 h-6 text-paint-yellow" />
                                </div>
                                <div>
                                    <h4 className="font-heading font-bold text-lg text-midnight-black mb-1">Creative Freedom</h4>
                                    <p className="text-midnight-black/60 text-sm leading-relaxed">Encouraging original ideas over rigid curriculum.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl bg-sky-blue/20 flex items-center justify-center shrink-0">
                                    <Heart className="w-6 h-6 text-sky-blue" />
                                </div>
                                <div>
                                    <h4 className="font-heading font-bold text-lg text-midnight-black mb-1">Passionate Teaching</h4>
                                    <p className="text-midnight-black/60 text-sm leading-relaxed">Experienced instructors who love what they do.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 sm:col-span-2">
                                <div className="w-12 h-12 rounded-xl bg-creative-orange/20 flex items-center justify-center shrink-0">
                                    <Users className="w-6 h-6 text-creative-orange" />
                                </div>
                                <div>
                                    <h4 className="font-heading font-bold text-lg text-midnight-black mb-1">Small Batch Sizes</h4>
                                    <p className="text-midnight-black/60 text-sm leading-relaxed">Personal attention for every student ensures rapid improvement.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-6 p-6 bg-soft-cream rounded-2xl border border-soft-grey">
                            <img
                                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1288&auto=format&fit=crop"
                                alt="Lead Instructor"
                                className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                            />
                            <div>
                                <h4 className="font-heading font-bold text-lg text-midnight-black">Priya Sharma</h4>
                                <p className="text-deep-purple font-medium text-sm">Lead Art Instructor • 10+ Years Exp.</p>
                            </div>
                        </div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
}
