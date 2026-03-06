"use client";

import { motion } from "framer-motion";
import { Phone, Mail, Clock, Navigation } from "lucide-react";

export function Location() {
    return (
        <section className="py-24 bg-white relative">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Map */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-soft-cream"
                    >
                        {/* Embedded Google Map iframe pointing to Mayur Vihar Phase 2 */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d14008.618641974716!2d77.30006734139943!3d28.625126848245595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce4a33edb114d%3A0xe5a1b3dd61af7693!2sMayur%20Vihar%20Phase%202%2C%20Delhi!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>

                        {/* Floating Contact Card on Map */}
                        <div className="absolute top-4 left-4 right-4 md:right-auto md:w-72 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-soft-grey md:max-w-xs transition-transform hover:-translate-y-1 duration-300">
                            <h4 className="font-heading font-bold text-lg text-deep-purple mb-2">Art 'n' Creation Studio</h4>
                            <p className="text-sm text-midnight-black/80 mb-4">Mayur Vihar Phase-2, Near Pocket A, New Delhi - 110091</p>
                            <a
                                href="https://maps.google.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full py-2.5 bg-sky-blue/10 hover:bg-sky-blue text-sky-blue hover:text-white rounded-xl text-sm font-bold transition-colors"
                            >
                                <Navigation className="w-4 h-4" /> Get Directions
                            </a>
                        </div>
                    </motion.div>

                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-paint-yellow/20 mb-6">
                            <span className="text-sm font-bold text-midnight-black uppercase tracking-wider">Visit Studio</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-heading font-bold text-midnight-black mb-8 leading-tight">
                            A Premium Creative Space in East Delhi
                        </h2>

                        <p className="text-lg text-midnight-black/70 mb-10">
                            Our studio is fully equipped with professional art supplies, proper lighting, and an inspiring atmosphere conducive to creativity. Walk in for a tour!
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="flex gap-4 items-start">
                                <div className="w-12 h-12 bg-creative-orange/10 rounded-xl flex items-center justify-center shrink-0">
                                    <Phone className="w-6 h-6 text-creative-orange" />
                                </div>
                                <div>
                                    <h4 className="font-heading font-bold text-lg mb-1">Call Us</h4>
                                    <a href="tel:+919876543210" className="text-midnight-black/70 hover:text-creative-orange font-medium">+91 98765 43210</a>
                                    <p className="text-sm text-midnight-black/50 mt-1">Mon-Sat, 9AM to 7PM</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="w-12 h-12 bg-deep-purple/10 rounded-xl flex items-center justify-center shrink-0">
                                    <Mail className="w-6 h-6 text-deep-purple" />
                                </div>
                                <div>
                                    <h4 className="font-heading font-bold text-lg mb-1">Email Us</h4>
                                    <a href="mailto:hello@artncreation.com" className="text-midnight-black/70 hover:text-deep-purple font-medium">hello@artncreation.com</a>
                                    <p className="text-sm text-midnight-black/50 mt-1">24/7 Support</p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start sm:col-span-2">
                                <div className="w-12 h-12 bg-sky-blue/10 rounded-xl flex items-center justify-center shrink-0">
                                    <Clock className="w-6 h-6 text-sky-blue" />
                                </div>
                                <div>
                                    <h4 className="font-heading font-bold text-lg mb-1">Studio Timings</h4>
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-midnight-black/70 mt-2">
                                        <span className="font-medium">Monday - Friday:</span>
                                        <span>3:00 PM - 8:00 PM</span>
                                        <span className="font-medium">Saturday:</span>
                                        <span>10:00 AM - 6:00 PM</span>
                                        <span className="font-medium text-creative-orange">Sunday:</span>
                                        <span className="text-creative-orange">Closed</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
}
