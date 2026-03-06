"use client";

import { motion, Variants } from "framer-motion";
import { PenTool, Paintbrush, Palette, Origami, Image as ImageIcon, Sparkles, Shapes, Brush } from "lucide-react";
import Link from "next/link";

const COURSES = [
    {
        title: "Drawing Basics",
        description: "Learn fundamental shapes, proportions, and perspective techniques.",
        ageGroup: "5+ Years",
        duration: "3 Months",
        icon: <Shapes className="w-8 h-8 text-creative-orange" />,
        color: "bg-creative-orange/10",
        hoverColor: "hover:bg-creative-orange",
    },
    {
        title: "Sketching & Shading",
        description: "Master light, shadow, and realistic pencil sketching.",
        ageGroup: "8+ Years",
        duration: "4 Months",
        icon: <PenTool className="w-8 h-8 text-deep-purple" />,
        color: "bg-deep-purple/10",
        hoverColor: "hover:bg-deep-purple",
    },
    {
        title: "Watercolor Painting",
        description: "Explore color theory, blending, and fluid painting techniques.",
        ageGroup: "10+ Years",
        duration: "6 Months",
        icon: <Palette className="w-8 h-8 text-paint-yellow" />,
        color: "bg-paint-yellow/10",
        hoverColor: "hover:bg-paint-yellow",
    },
    {
        title: "Acrylic Canvas Art",
        description: "Create vibrant, textured masterpieces on professional canvas.",
        ageGroup: "12+ Years",
        duration: "6 Months",
        icon: <Brush className="w-8 h-8 text-sky-blue" />,
        color: "bg-sky-blue/10",
        hoverColor: "hover:bg-sky-blue",
    },
    {
        title: "Creative Crafts",
        description: "Origami, paper mache, and sustainable DIY projects.",
        ageGroup: "5+ Years",
        duration: "Ongoing",
        icon: <Origami className="w-8 h-8 text-creative-orange" />,
        color: "bg-creative-orange/10",
        hoverColor: "hover:bg-creative-orange",
    },
    {
        title: "Kids Hobby Classes",
        description: "Fun, experimental mixed media art for young creatives.",
        ageGroup: "4-7 Years",
        duration: "Ongoing",
        icon: <Sparkles className="w-8 h-8 text-deep-purple" />,
        color: "bg-deep-purple/10",
        hoverColor: "hover:bg-deep-purple",
    },
    {
        title: "School Project Art",
        description: "Guided assistance for complex school art & science models.",
        ageGroup: "All Ages",
        duration: "Flexible",
        icon: <ImageIcon className="w-8 h-8 text-sky-blue" />,
        color: "bg-sky-blue/10",
        hoverColor: "hover:bg-sky-blue",
    },
    {
        title: "Clay Modelling",
        description: "3D sculpting, pottery basics, and fine motor skill development.",
        ageGroup: "6+ Years",
        duration: "3 Months",
        icon: <Paintbrush className="w-8 h-8 text-paint-yellow" />,
        color: "bg-paint-yellow/10",
        hoverColor: "hover:bg-paint-yellow",
    },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Courses() {
    return (
        <section id="courses" className="py-24 bg-soft-cream relative">
            <div className="container mx-auto px-4 md:px-8">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-creative-orange/10 mb-6">
                        <span className="w-2 h-2 rounded-full bg-creative-orange animate-pulse" />
                        <span className="text-sm font-bold text-creative-orange uppercase tracking-wider">Premium Curriculum</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-black mb-6">
                        Our Art Classes
                    </h2>
                    <p className="text-lg text-midnight-black/70">
                        Tailored programs for every age and skill level. Whether you're a curious beginner or an aspiring artist, we have the perfect class for you.
                    </p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {COURSES.map((course, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className={`group bg-white rounded-3xl p-8 border border-soft-grey shadow-sm hover:shadow-2xl transition-all duration-300 relative overflow-hidden flex flex-col h-full`}
                        >
                            {/* Hover background color fill */}
                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0 ${course.hoverColor}`} />

                            <div className="relative z-10 flex flex-col h-full">
                                <div className={`w-16 h-16 rounded-2xl ${course.color} flex items-center justify-center mb-6 group-hover:bg-white transition-colors duration-300`}>
                                    {course.icon}
                                </div>

                                <h3 className="font-heading font-bold text-xl text-midnight-black mb-3 group-hover:text-white transition-colors duration-300">
                                    {course.title}
                                </h3>

                                <p className="text-midnight-black/70 text-sm mb-6 flex-grow group-hover:text-white/90 transition-colors duration-300">
                                    {course.description}
                                </p>

                                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider mb-6 group-hover:text-white/90 transition-colors duration-300">
                                    <span>{course.ageGroup}</span>
                                    <span>{course.duration}</span>
                                </div>

                                <Link
                                    href="#demo"
                                    className="inline-flex items-center font-bold text-deep-purple group-hover:text-white transition-colors duration-300 gap-2 mt-auto"
                                >
                                    View Details
                                    <span className="w-6 h-6 rounded-full bg-deep-purple/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                                        →
                                    </span>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
