"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Image as ImageIcon, Loader2 } from "lucide-react";

export function AIArtGenerator() {
    const [prompt, setPrompt] = useState("");
    const [status, setStatus] = useState<"idle" | "generating" | "success" | "error">("idle");
    const [imageUrl, setImageUrl] = useState<string | null>(null);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setStatus("generating");

        try {
            // Call our serverless API route
            const res = await fetch("/api/generate-art", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });

            const data = await res.json();

            if (res.ok && data.success) {
                setImageUrl(data.imageUrl);
                setStatus("success");
            } else {
                setStatus("error");
            }
        } catch (error) {
            console.error(error);
            setStatus("error");
        }
    };

    return (
        <section className="py-24 bg-midnight-black relative overflow-hidden">
            {/* Dark theme background glowing effects */}
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-deep-purple/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-creative-orange/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16">

                <div className="lg:w-1/2 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-md">
                            <Sparkles className="w-4 h-4 text-paint-yellow" />
                            <span className="text-sm font-bold text-white uppercase tracking-wider">AI Innovation Demo</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
                            Generate Concepts with <span className="text-transparent bg-clip-text bg-gradient-to-r from-paint-yellow to-creative-orange">Artificial Intelligence</span>
                        </h2>

                        <p className="text-lg text-white/70 mb-8 max-w-lg">
                            Experience the future of digital art. Type a creative prompt below and see how our integrated AI engines interpret your imagination in seconds.
                        </p>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        onSubmit={handleGenerate}
                        className="bg-white/5 border border-white/10 p-2 rounded-2xl flex flex-col sm:flex-row gap-2 backdrop-blur-md relative z-20"
                    >
                        <input
                            type="text"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="A beautiful sunset over abstract mountains, digital art..."
                            className="bg-transparent text-white px-4 py-3 flex-grow outline-none placeholder:text-white/30"
                            required
                        />
                        <button
                            disabled={status === "generating"}
                            type="submit"
                            className="bg-gradient-to-r from-deep-purple to-creative-orange hover:from-creative-orange hover:to-paint-yellow text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-creative-orange/20 disabled:opacity-50 flex items-center justify-center gap-2 shrink-0"
                        >
                            {status === "generating" ? (
                                <><Loader2 className="w-5 h-5 animate-spin" /> Imagining...</>
                            ) : (
                                <><Sparkles className="w-5 h-5" /> Generate Art</>
                            )}
                        </button>
                    </motion.form>

                    {status === "error" && (
                        <p className="text-red-400 mt-4 text-sm font-medium">Failed to generate image. Please try another prompt.</p>
                    )}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="lg:w-1/2 w-full max-w-lg mx-auto aspect-square rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden flex items-center justify-center relative shadow-2xl"
                >
                    <AnimatePresence mode="wait">
                        {status === "idle" && (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center text-white/30"
                            >
                                <ImageIcon className="w-16 h-16 mb-4 opacity-50" />
                                <p className="font-heading font-medium">Your creation will appear here</p>
                            </motion.div>
                        )}

                        {status === "generating" && (
                            <motion.div
                                key="loading"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                className="absolute inset-0 flex flex-col items-center justify-center bg-midnight-black/80 backdrop-blur-md z-10"
                            >
                                <div className="w-16 h-16 border-4 border-white/10 border-t-creative-orange rounded-full animate-spin mb-4" />
                                <p className="text-white font-medium animate-pulse">Consulting the muse...</p>
                            </motion.div>
                        )}

                        {status === "success" && imageUrl && (
                            <motion.img
                                key="result"
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                src={imageUrl}
                                alt={`AI Generated Art for prompt: ${prompt}`}
                                className="w-full h-full object-cover"
                            />
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
