"use client";

import { motion } from "framer-motion";
import { Award, Users, Smile, Focus, Wallet, GraduationCap } from "lucide-react";

const REASONS = [
    {
        icon: <Award className="w-10 h-10 text-white" />,
        title: "Experienced Faculty",
        description: "Learn from professional artists with 10+ years of teaching expertise.",
        color: "bg-deep-purple",
    },
    {
        icon: <Users className="w-10 h-10 text-white" />,
        title: "Small Batch Sizes",
        description: "Maximum 10-12 students per batch ensuring dedicated focus on each individual.",
        color: "bg-creative-orange",
    },
    {
        icon: <Focus className="w-10 h-10 text-white" />,
        title: "Personal Attention",
        description: "Customized learning pace tailored to your specific skill level and goals.",
        color: "bg-sky-blue",
    },
    {
        icon: <Smile className="w-10 h-10 text-midnight-black" />,
        title: "Fun Learning",
        description: "An engaging, stress-free environment that encourages self-expression.",
        color: "bg-paint-yellow",
    },
    {
        icon: <GraduationCap className="w-10 h-10 text-white" />,
        title: "Creative Environment",
        description: "A premium, fully-equipped studio designed to inspire your best work.",
        color: "bg-deep-purple",
    },
    {
        icon: <Wallet className="w-10 h-10 text-white" />,
        title: "Affordable Classes",
        description: "High-quality premium art education structured at competitive local pricing.",
        color: "bg-creative-orange",
    },
];

export function WhyChooseUs() {
    return (
        <section className="py-24 bg-midnight-black relative overflow-hidden">
            {/* Background Shapes */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-deep-purple/10 skew-x-12 translate-x-32" />
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-creative-orange/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
                    >
                        Why Choose Us?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-soft-grey/80"
                    >
                        Join the most highly-rated art studio in Mayur Vihar, where every session is crafted to bring out your maximum creative potential.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {REASONS.map((reason, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            key={index}
                            className="group bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(90,46,166,0.15)]"
                        >
                            <div className={`w-20 h-20 rounded-2xl ${reason.color} flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300 group-hover:rotate-3`}>
                                {reason.icon}
                            </div>
                            <h3 className="text-2xl font-heading font-bold text-white mb-4">
                                {reason.title}
                            </h3>
                            <p className="text-soft-grey/70 leading-relaxed">
                                {reason.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
