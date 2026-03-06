"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectCards } from "swiper/modules";
import { Quote, Star } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-cards";

const TESTIMONIALS = [
    {
        studentName: "Aarav K.",
        parentName: "Sneha Khanna",
        feedback: "My son's drawing skills improved amazingly within just 3 months! Priya ma'am is extremely patient and guides each child with personal attention. The studio environment is beautiful.",
        rating: 5,
        course: "Drawing Basics",
    },
    {
        studentName: "Riya S.",
        parentName: "Amit Singh",
        feedback: "The best fine arts institute in East Delhi hands down. The acrylic canvas painting classes completely changed Riya's approach to colors. Highly recommended for creative kids.",
        rating: 5,
        course: "Acrylic Canvas Art",
    },
    {
        studentName: "Dev M.",
        parentName: "Pooja Mishra",
        feedback: "Value for money and an incredible learning experience. Dev looks forward to his clay modelling sessions every week. The teachers are true professionals and the facility is top notch.",
        rating: 5,
        course: "Clay Modelling",
    },
    {
        studentName: "Ananya P.",
        parentName: "Rajeev Patel",
        feedback: "We enrolled Ananya for the summer hobby classes and she created over 10 beautiful crafts. The academy really knows how to bring out the artist in every child.",
        rating: 5,
        course: "Creative Crafts",
    }
];

export function Testimonials() {
    return (
        <section className="py-24 bg-soft-cream relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-10 left-10 text-deep-purple/5 rotate-12 -z-0">
                <Quote className="w-64 h-64" />
            </div>

            <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16">

                {/* Text Area */}
                <div className="lg:w-1/2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-deep-purple/10 mb-6">
                        <span className="w-2 h-2 rounded-full bg-deep-purple animate-pulse" />
                        <span className="text-sm font-bold text-deep-purple uppercase tracking-wider">Parent Feedback</span>
                    </div>
                    <motion.h2
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-heading font-bold text-midnight-black mb-6"
                    >
                        What Our <span className="text-creative-orange">Community</span> Says
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-midnight-black/70 mb-10 leading-relaxed"
                    >
                        Don't just take our word for it. Read the success stories and wonderful experiences of parents who trusted us with their child's creative journey in Mayur Vihar Phase 2.
                    </motion.p>

                    <div className="flex items-center gap-6">
                        <div className="flex -space-x-4">
                            <img className="w-12 h-12 rounded-full border-2 border-soft-cream object-cover" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop" alt="Parent" />
                            <img className="w-12 h-12 rounded-full border-2 border-soft-cream object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop" alt="Parent" />
                            <img className="w-12 h-12 rounded-full border-2 border-soft-cream object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="Parent" />
                            <div className="w-12 h-12 rounded-full border-2 border-soft-cream bg-paint-yellow flex items-center justify-center text-midnight-black font-bold text-sm">
                                +4k
                            </div>
                        </div>
                        <div>
                            <div className="flex gap-1 mb-1">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 text-creative-orange fill-creative-orange" />)}
                            </div>
                            <p className="font-medium text-midnight-black/80 text-sm">4.9/5 from 300+ Parents</p>
                        </div>
                    </div>
                </div>

                {/* Carousel Area */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="lg:w-1/2 w-full max-w-[400px] lg:max-w-[500px] mx-auto perspective-1000"
                >
                    <Swiper
                        effect={'cards'}
                        grabCursor={true}
                        modules={[EffectCards, Pagination, Autoplay]}
                        autoplay={{ delay: 3500, disableOnInteraction: false }}
                        pagination={{ clickable: true, dynamicBullets: true }}
                        className="w-full h-[450px]"
                    >
                        {TESTIMONIALS.map((data, idx) => (
                            <SwiperSlide key={idx} className="bg-white rounded-3xl shadow-xl border border-soft-grey p-8 flex flex-col justify-between h-full">
                                <div>
                                    <div className="flex justify-between items-start mb-6">
                                        <Quote className="w-10 h-10 text-sky-blue/30" />
                                        <div className="flex gap-1">
                                            {[...Array(data.rating)].map((_, i) => (
                                                <Star key={i} className="w-5 h-5 text-paint-yellow fill-paint-yellow" />
                                            ))}
                                        </div>
                                    </div>

                                    <p className="font-quote text-xl leading-relaxed text-midnight-black/90 italic mb-6 line-clamp-6">
                                        "{data.feedback}"
                                    </p>
                                </div>

                                <div className="mt-auto pt-6 border-t border-soft-grey">
                                    <p className="font-heading font-bold text-lg text-midnight-black">{data.parentName}</p>
                                    <p className="text-sm text-deep-purple font-medium">Parent of {data.studentName}</p>
                                    <p className="text-xs text-midnight-black/50 mt-1 uppercase tracking-wider">{data.course}</p>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </motion.div>

            </div>
        </section>
    );
}
