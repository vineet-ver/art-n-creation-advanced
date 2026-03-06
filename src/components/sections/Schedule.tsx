"use client";

import { motion } from "framer-motion";
import { Clock, Calendar as CalendarIcon, MapPin } from "lucide-react";

const SCHEDULE = [
    { day: "Monday", class: "Drawing Basics", time: "4:00 PM - 5:30 PM", age: "5-10 Yrs" },
    { day: "Monday", class: "Acrylic Painting", time: "6:00 PM - 7:30 PM", age: "12+ Yrs" },
    { day: "Tuesday", class: "Creative Crafts", time: "4:00 PM - 5:30 PM", age: "6-12 Yrs" },
    { day: "Wednesday", class: "Sketching & Shading", time: "5:00 PM - 6:30 PM", age: "8+ Yrs" },
    { day: "Thursday", class: "Watercolor Painting", time: "5:00 PM - 6:30 PM", age: "10+ Yrs" },
    { day: "Friday", class: "Hobby Art (Mixed)", time: "4:30 PM - 6:00 PM", age: "All Ages" },
    { day: "Saturday", class: "Advanced Canvas", time: "10:00 AM - 12:00 PM", age: "15+ Yrs" },
    { day: "Saturday", class: "Clay Modelling", time: "1:00 PM - 2:30 PM", age: "6+ Yrs" },
];

export function Schedule() {
    return (
        <section id="schedule" className="py-24 bg-white relative">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-blue/10 mb-6"
                    >
                        <CalendarIcon className="w-4 h-4 text-sky-blue" />
                        <span className="text-sm font-bold text-sky-blue uppercase tracking-wider">Weekly Timetable</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-bold text-midnight-black mb-6"
                    >
                        Class Schedule
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-midnight-black/70"
                    >
                        Find the perfect time slot for your creative journey. We offer flexible batches throughout the week.
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto bg-white rounded-3xl border border-soft-grey shadow-xl overflow-hidden"
                >
                    {/* Header Row */}
                    <div className="hidden md:grid grid-cols-4 bg-deep-purple p-6 text-white font-heading font-bold text-lg">
                        <div>Day</div>
                        <div>Class Topic</div>
                        <div>Time Slot</div>
                        <div>Age Group</div>
                    </div>

                    {/* Rows */}
                    <div className="divide-y divide-soft-grey">
                        {SCHEDULE.map((item, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-1 md:grid-cols-4 p-6 hover:bg-soft-cream transition-colors duration-300 items-center gap-4 md:gap-0 group"
                            >
                                {/* Mobile Labels are added for responsive design */}
                                <div className="font-bold text-midnight-black text-xl md:text-base">
                                    <span className="md:hidden text-sm uppercase tracking-wider text-soft-grey block mb-1">Day</span>
                                    {item.day}
                                </div>

                                <div>
                                    <span className="md:hidden text-sm uppercase tracking-wider text-soft-grey block mb-1">Topic</span>
                                    <span className="inline-block px-4 py-1.5 bg-sky-blue/10 text-sky-blue font-semibold rounded-lg group-hover:bg-sky-blue group-hover:text-white transition-colors duration-300">
                                        {item.class}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 text-midnight-black/80 font-medium">
                                    <span className="md:hidden text-sm uppercase tracking-wider text-soft-grey block mr-2">Time:</span>
                                    <Clock className="w-5 h-5 text-creative-orange hidden md:block" />
                                    {item.time}
                                </div>

                                <div className="text-midnight-black/80 font-medium font-heading">
                                    <span className="md:hidden text-sm uppercase tracking-wider text-soft-grey block mb-1">Age</span>
                                    {item.age}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-soft-cream p-6 border-t border-soft-grey flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="flex items-center gap-2 text-midnight-black/70 font-medium text-sm">
                            <MapPin className="w-5 h-5 text-deep-purple" />
                            All classes held at our Mayur Vihar Studio.
                        </p>
                        <a href="#demo" className="text-deep-purple font-bold hover:text-creative-orange transition-colors">
                            Request Alternative Timing →
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
