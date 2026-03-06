"use client";

import Link from "next/link";
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail, Paintbrush } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-midnight-black text-soft-cream pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand & About */}
                    <div className="flex flex-col gap-6">
                        <Link href="/" className="flex items-center gap-2 group w-fit">
                            <div className="bg-deep-purple p-2 rounded-xl text-white group-hover:bg-creative-orange transition-colors duration-300">
                                <Paintbrush className="w-6 h-6" />
                            </div>
                            <span className="font-heading font-bold text-xl md:text-2xl text-white">
                                Art &apos;n&apos; Creation
                            </span>
                        </Link>
                        <p className="text-soft-grey leading-relaxed">
                            Unleashing creativity through art. Join our premium academy in Mayur Vihar and discover your inner artist.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-deep-purple/20 flex items-center justify-center text-white hover:bg-creative-orange hover:scale-110 transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-deep-purple/20 flex items-center justify-center text-white hover:bg-creative-orange hover:scale-110 transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-deep-purple/20 flex items-center justify-center text-white hover:bg-creative-orange hover:scale-110 transition-all">
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col gap-6">
                        <h3 className="font-heading font-semibold text-xl text-white relative inline-block w-fit">
                            Quick Links
                            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-creative-orange rounded-full"></span>
                        </h3>
                        <ul className="flex flex-col gap-3">
                            <li><Link href="#about" className="text-soft-grey hover:text-paint-yellow transition-colors">About Academy</Link></li>
                            <li><Link href="#courses" className="text-soft-grey hover:text-paint-yellow transition-colors">Art Classes</Link></li>
                            <li><Link href="#gallery" className="text-soft-grey hover:text-paint-yellow transition-colors">Student Gallery</Link></li>
                            <li><Link href="#schedule" className="text-soft-grey hover:text-paint-yellow transition-colors">Class Schedule</Link></li>
                            <li><Link href="#blog" className="text-soft-grey hover:text-paint-yellow transition-colors">Art Blog</Link></li>
                        </ul>
                    </div>

                    {/* Courses */}
                    <div className="flex flex-col gap-6">
                        <h3 className="font-heading font-semibold text-xl text-white relative inline-block w-fit">
                            Top Courses
                            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-creative-orange rounded-full"></span>
                        </h3>
                        <ul className="flex flex-col gap-3">
                            <li className="text-soft-grey">Drawing & Sketching</li>
                            <li className="text-soft-grey">Watercolor Painting</li>
                            <li className="text-soft-grey">Acrylic Canvas Art</li>
                            <li className="text-soft-grey">Creative Crafts</li>
                            <li className="text-soft-grey">Clay Modelling</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col gap-6">
                        <h3 className="font-heading font-semibold text-xl text-white relative inline-block w-fit">
                            Contact Us
                            <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-creative-orange rounded-full"></span>
                        </h3>
                        <ul className="flex flex-col gap-4">
                            <li className="flex items-start gap-3 text-soft-grey">
                                <MapPin className="w-5 h-5 text-creative-orange shrink-0 mt-1" />
                                <span>Mayur Vihar Phase-2, <br />New Delhi, 110091</span>
                            </li>
                            <li className="flex items-center gap-3 text-soft-grey">
                                <Phone className="w-5 h-5 text-creative-orange shrink-0" />
                                <a href="tel:+919876543210" className="hover:text-paint-yellow transition-colors">+91 98765 43210</a>
                            </li>
                            <li className="flex items-center gap-3 text-soft-grey">
                                <Mail className="w-5 h-5 text-creative-orange shrink-0" />
                                <a href="mailto:hello@artncreation.com" className="hover:text-paint-yellow transition-colors">hello@artncreation.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-soft-grey/60 text-sm text-center md:text-left">
                        © {new Date().getFullYear()} Art &apos;n&apos; Creation. All rights reserved.
                    </p>
                    <div className="flex gap-4 text-sm text-soft-grey/60">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
