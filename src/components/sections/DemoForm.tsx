"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

export function DemoForm() {
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        const form = e.target as HTMLFormElement;
        const formData = {
            name: (form.elements.namedItem("name") as HTMLInputElement).value,
            phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
            age: (form.elements.namedItem("age") as HTMLInputElement).value,
            interest: (form.elements.namedItem("interest") as HTMLSelectElement).value,
        };

        try {
            const res = await fetch("/api/demo", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (res.ok && data.success) {
                setStatus("success");
            } else {
                alert(data.message || "Failed to submit request.");
                setStatus("idle");
            }
        } catch (error) {
            console.error(error);
            alert("An unexpected error occurred.");
            setStatus("idle");
        }
    };

    return (
        <section id="demo" className="py-24 bg-paint-yellow/10 relative overflow-hidden">

            {/* Decorative Paint Splatter Shapes using SVG or simple CSS */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-creative-orange/20 rounded-full blur-[40px]" />
            <div className="absolute bottom-20 right-10 w-48 h-48 bg-deep-purple/20 rounded-full blur-[60px]" />

            <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16">

                {/* Text Content */}
                <div className="lg:w-1/2">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-8 rotate-12"
                    >
                        <span className="text-3xl">🎨</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-heading font-bold text-midnight-black mb-6 leading-tight"
                    >
                        Book Your <span className="text-deep-purple relative">
                            Free Demo
                            <span className="absolute bottom-0 left-0 w-full h-2 bg-paint-yellow -z-10 rounded"></span>
                        </span> Class Today
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-midnight-black/70 mb-8 max-w-lg"
                    >
                        Not sure which class is right for your child? Experience our premium teaching methodology firsthand with a complimentary 45-minute demo session.
                    </motion.p>

                    <motion.ul
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="space-y-4"
                    >
                        <li className="flex items-center gap-3 font-medium text-midnight-black">
                            <CheckCircle className="w-5 h-5 text-creative-orange" /> Studio Tour & Art Assessment
                        </li>
                        <li className="flex items-center gap-3 font-medium text-midnight-black">
                            <CheckCircle className="w-5 h-5 text-creative-orange" /> Meet Our Expert Instructors
                        </li>
                        <li className="flex items-center gap-3 font-medium text-midnight-black">
                            <CheckCircle className="w-5 h-5 text-creative-orange" /> Personalized Course Recommendation
                        </li>
                    </motion.ul>
                </div>

                {/* Form Container */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="lg:w-1/2 w-full max-w-md mx-auto"
                >
                    <div className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-8 md:p-10 border border-soft-grey/50 relative overflow-hidden">
                        {/* Top color bar */}
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-deep-purple via-creative-orange to-paint-yellow" />

                        <h3 className="font-heading font-bold text-2xl text-midnight-black mb-6">Reserve Your Spot</h3>

                        {status === "success" ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center py-10 text-center"
                            >
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                    <CheckCircle className="w-10 h-10 text-green-600" />
                                </div>
                                <h4 className="font-heading font-bold text-xl text-midnight-black mb-2">Request Received!</h4>
                                <p className="text-midnight-black/70 font-medium">
                                    Thank you! Our admissions team will call you within 24 hours to schedule the demo class.
                                </p>
                                <button
                                    onClick={() => setStatus("idle")}
                                    className="mt-8 px-6 py-2 bg-soft-cream text-midnight-black font-semibold rounded-full hover:bg-paint-yellow/50 transition-colors"
                                >
                                    Book Another Demo
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-midnight-black mb-2">Parent/Student Name</label>
                                    <input required type="text" id="name" className="w-full px-4 py-3 rounded-xl bg-soft-cream border border-transparent focus:border-deep-purple focus:bg-white outline-none transition-all" placeholder="Enter full name" />
                                </div>

                                <div className="grid grid-cols-2 gap-5">
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-semibold text-midnight-black mb-2">Phone Number</label>
                                        <input required type="tel" id="phone" className="w-full px-4 py-3 rounded-xl bg-soft-cream border border-transparent focus:border-deep-purple focus:bg-white outline-none transition-all" placeholder="+91 XXXXX" />
                                    </div>
                                    <div>
                                        <label htmlFor="age" className="block text-sm font-semibold text-midnight-black mb-2">Child Age</label>
                                        <input type="number" id="age" className="w-full px-4 py-3 rounded-xl bg-soft-cream border border-transparent focus:border-deep-purple focus:bg-white outline-none transition-all" placeholder="E.g. 8" />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="interest" className="block text-sm font-semibold text-midnight-black mb-2">Preferred Class</label>
                                    <select id="interest" className="w-full px-4 py-3 rounded-xl bg-soft-cream border border-transparent focus:border-deep-purple focus:bg-white outline-none transition-all appearance-none cursor-pointer">
                                        <option value="">Select a course...</option>
                                        <option value="drawing">Drawing Basics</option>
                                        <option value="painting">Acrylic & Watercolor</option>
                                        <option value="crafts">Creative Crafts</option>
                                        <option value="clay">Clay Modelling</option>
                                        <option value="other">Not Sure</option>
                                    </select>
                                </div>

                                <div className="pt-2">
                                    <button
                                        disabled={status === "loading"}
                                        type="submit"
                                        className="w-full h-14 bg-deep-purple text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-midnight-black transition-all shadow-md active:scale-95 disabled:opacity-70"
                                    >
                                        {status === "loading" ? (
                                            <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        ) : (
                                            <>Submit Request <Send className="w-5 h-5" /></>
                                        )}
                                    </button>
                                </div>
                                <p className="text-center text-xs text-midnight-black/50 mt-4">
                                    By submitting, you agree to our Terms and Privacy Policy.
                                </p>
                            </form>
                        )}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
