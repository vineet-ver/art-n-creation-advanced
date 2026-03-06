"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export function VideoShowcase() {
    return (
        <section className="py-24 bg-soft-cream relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-black mb-6">
                        Inside The Studio
                    </h2>
                    <p className="text-lg text-midnight-black/70">
                        Watch our students in action as they bring imagination to life under expert guidance.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-5xl mx-auto relative rounded-3xl overflow-hidden shadow-2xl group border border-soft-grey"
                >
                    {/* Simulated Video Thumbnail / Embed */}
                    <div className="aspect-video w-full bg-midnight-black relative">
                        {/* We use an image to simulate the video cover for the demo */}
                        <img
                            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2000&auto=format&fit=crop"
                            alt="Student Artwork Time-lapse"
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-90 transition-opacity duration-500"
                        />

                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <button className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border hover:scale-110 active:scale-95 border-white shadow-[0_0_40px_rgba(255,255,255,0.3)] flex items-center justify-center group-hover:bg-white/30 transition-all duration-300">
                                <Play className="w-8 h-8 text-white fill-white ml-1" />
                            </button>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
