"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Paintbrush } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Courses", href: "#courses" },
    { name: "Gallery", href: "#gallery" },
    { name: "Schedule", href: "#schedule" },
];

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-white/80 backdrop-blur-md shadow-sm py-4"
                    : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-deep-purple p-2 rounded-xl text-white group-hover:bg-creative-orange transition-colors duration-300">
                        <Paintbrush className="w-6 h-6" />
                    </div>
                    <span className="font-heading font-bold text-xl md:text-2xl text-deep-purple">
                        Art &apos;n&apos; Creation
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-midnight-black hover:text-creative-orange font-medium transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="#demo"
                        className="bg-creative-orange hover:bg-deep-purple text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                    >
                        Book Free Demo
                    </Link>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-midnight-black"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.nav
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg py-6 px-4 flex flex-col gap-4 border-t md:hidden"
                    >
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-midnight-black font-medium text-lg border-b border-soft-grey pb-2"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="#demo"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="bg-deep-purple text-white px-6 py-3 rounded-xl font-semibold text-center mt-2 shadow-md"
                        >
                            Book Free Demo
                        </Link>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}
