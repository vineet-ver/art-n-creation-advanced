"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";

const ARTICLES = [
    {
        title: "5 Proven Benefits of Art for Kids' Cognitive Development",
        excerpt: "Discover how drawing and painting can significantly improve your child's problem-solving skills and emotional intelligence.",
        image: "https://images.unsplash.com/photo-1544265444-23963283f3e0?q=80&w=1459&auto=format&fit=crop",
        date: "Mar 15, 2024",
        category: "Child Psychology",
    },
    {
        title: "How to Choose the Right Paint Brushes for Beginners",
        excerpt: "A comprehensive guide to understanding different brush types, hairs, and shapes for your first watercolor or acrylic set.",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2071&auto=format&fit=crop",
        date: "Apr 02, 2024",
        category: "Tutorials",
    },
    {
        title: "The Ultimate Guide to Acrylic Blending Techniques",
        excerpt: "Learn the secrets of achieving smooth gradients and seamless transitions when working with fast-drying acrylic paints.",
        image: "https://images.unsplash.com/photo-1580136608260-4ebce9181140?q=80&w=1536&auto=format&fit=crop",
        date: "Apr 18, 2024",
        category: "Techniques",
    },
];

export function BlogPreview() {
    return (
        <section id="blog" className="py-24 bg-soft-cream relative">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-paint-yellow/20 mb-6">
                            <BookOpen className="w-4 h-4 text-midnight-black" />
                            <span className="text-sm font-bold text-midnight-black uppercase tracking-wider">Art Journal</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-black mb-6">
                            Latest Articles & Tips
                        </h2>
                        <p className="text-lg text-midnight-black/70">
                            Insights, tutorials, and inspiration from our experienced instructors to fuel your creative journey.
                        </p>
                    </div>

                    <Link
                        href="/blog"
                        className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-deep-purple text-deep-purple font-semibold hover:bg-deep-purple hover:text-white transition-all group"
                    >
                        View All Posts
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {ARTICLES.map((article, index) => (
                        <motion.article
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            key={index}
                            className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-soft-grey group flex flex-col"
                        >
                            <div className="relative h-60 overflow-hidden">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-deep-purple uppercase tracking-wider">
                                    {article.category}
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <span className="text-sm text-midnight-black/50 font-medium mb-3">{article.date}</span>
                                <Link href="#" className="mb-4 inline-block">
                                    <h3 className="font-heading font-bold text-xl text-midnight-black group-hover:text-creative-orange transition-colors line-clamp-2">
                                        {article.title}
                                    </h3>
                                </Link>
                                <p className="text-midnight-black/70 mb-6 line-clamp-3">
                                    {article.excerpt}
                                </p>
                                <div className="mt-auto">
                                    <Link
                                        href="#"
                                        className="inline-flex items-center gap-2 text-deep-purple font-bold hover:text-creative-orange transition-colors"
                                    >
                                        Read Article <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                <Link
                    href="/blog"
                    className="md:hidden mt-10 inline-flex items-center justify-center gap-2 w-full px-6 py-4 rounded-full border-2 border-deep-purple text-deep-purple font-semibold hover:bg-deep-purple hover:text-white transition-all group"
                >
                    View All Posts
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </section>
    );
}
