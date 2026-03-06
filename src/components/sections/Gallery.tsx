"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ZoomIn } from "lucide-react";

// For a real app, this would come from a CMS or DB.
const GALLERY_ITEMS = [
    { id: 1, category: "paintings", title: "Sunset Oil Canvas", src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1545&auto=format&fit=crop", span: "md:col-span-2 md:row-span-2" },
    { id: 2, category: "sketches", title: "Charcoal Portrait", src: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=1287&auto=format&fit=crop", span: "col-span-1 row-span-1" },
    { id: 3, category: "crafts", title: "Clay Vase Pottery", src: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1470&auto=format&fit=crop", span: "md:row-span-2 col-span-1" },
    { id: 4, category: "student work", title: "Kids Acrylic Abstract", src: "https://images.unsplash.com/photo-1510936111840-65e1511433bb?q=80&w=1490&auto=format&fit=crop", span: "col-span-1 row-span-1" },
    { id: 5, category: "paintings", title: "Watercolor Landscape", src: "https://images.unsplash.com/photo-1580136608260-4ebce9181140?q=80&w=1536&auto=format&fit=crop", span: "col-span-1 row-span-1" },
    { id: 6, category: "student work", title: "Class Project Collage", src: "https://images.unsplash.com/photo-1544265444-23963283f3e0?q=80&w=1459&auto=format&fit=crop", span: "md:col-span-2 col-span-1" },
];

const CATEGORIES = ["All", "Sketches", "Paintings", "Crafts", "Student Work"];

export function Gallery() {
    const [filter, setFilter] = useState("All");
    const [selectedImg, setSelectedImg] = useState<{ src: string, title: string } | null>(null);

    const filteredItems = filter === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter(item => item.category.toLowerCase() === filter.toLowerCase());

    return (
        <section id="gallery" className="py-24 bg-white relative">
            <div className="container mx-auto px-4 md:px-8">

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-black mb-6">
                            Creative Portfolio
                        </h2>
                        <p className="text-lg text-midnight-black/70">
                            A showcase of masterpieces created by our talented students and instructors.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map(category => (
                            <button
                                key={category}
                                onClick={() => setFilter(category)}
                                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${filter === category
                                        ? "bg-deep-purple text-white shadow-md scale-105"
                                        : "bg-soft-cream text-midnight-black hover:bg-paint-yellow/30"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[250px]"
                >
                    <AnimatePresence>
                        {filteredItems.map(item => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.4 }}
                                key={item.id}
                                className={`relative group rounded-3xl overflow-hidden cursor-pointer ${item.span}`}
                                onClick={() => setSelectedImg({ src: item.src, title: item.title })}
                            >
                                <img
                                    src={item.src}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-deep-purple/80 via-deep-purple/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <span className="text-paint-yellow font-bold text-xs uppercase tracking-wider mb-2 block">
                                            {item.category}
                                        </span>
                                        <h3 className="text-white font-heading font-bold text-xl flex items-center justify-between">
                                            {item.title}
                                            <ZoomIn className="w-6 h-6 text-white/70" />
                                        </h3>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-midnight-black/90 backdrop-blur-sm"
                        onClick={() => setSelectedImg(null)}
                    >
                        <button
                            className="absolute top-6 right-6 text-white bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors"
                            onClick={(e) => { e.stopPropagation(); setSelectedImg(null); }}
                        >
                            <X className="w-6 h-6" />
                        </button>
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-5xl w-full max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl"
                        >
                            <img
                                src={selectedImg.src}
                                alt={selectedImg.title}
                                className="w-full h-full object-contain bg-midnight-black"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                                <h3 className="text-white font-heading font-bold text-2xl">{selectedImg.title}</h3>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
