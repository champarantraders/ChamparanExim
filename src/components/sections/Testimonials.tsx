"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
    {
        quote:
            "Champaran Traders has been our go-to supplier for basmati rice and spices for over five years. Their quality is unmatched and shipments are always on time.",
        name: "James Mitchell",
        company: "Pacific Foods Ltd.",
        country: "Australia",
        flag: "🇦🇺",
    },
    {
        quote:
            "We were impressed by their transparent pricing and complete export documentation. The handloom textiles we source from them are consistently outstanding.",
        name: "Sophia Müller",
        company: "EuroWeave GmbH",
        country: "Germany",
        flag: "🇩🇪",
    },
    {
        quote:
            "Their team handled all shipping logistics seamlessly. The organic produce quality exceeded our standards, and our customers love the products.",
        name: "Ahmed Al-Rashid",
        company: "Gulf Premium Trading",
        country: "UAE",
        flag: "🇦🇪",
    },
    {
        quote:
            "From cotton fabrics to traditional garments, every order has been delivered with precision. Champaran Traders is a partner we trust completely.",
        name: "Emily Chen",
        company: "AsiaStyle Inc.",
        country: "Singapore",
        flag: "🇸🇬",
    },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);

    const next = useCallback(() => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
    }, []);

    const prev = () => {
        setCurrent(
            (prev) => (prev - 1 + testimonials.length) % testimonials.length
        );
    };

    useEffect(() => {
        const timer = setInterval(next, 6000);
        return () => clearInterval(timer);
    }, [next]);

    return (
        <section className="bg-warm-100 py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <span className="mb-3 inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700">
                        Testimonials
                    </span>
                    <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                        What Our{" "}
                        <span className="text-primary-600">Clients Say</span>
                    </h2>
                </motion.div>

                {/* Carousel */}
                <div className="relative mx-auto max-w-3xl">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.4 }}
                            className="rounded-2xl border border-gray-100 bg-white p-8 shadow-lg sm:p-12"
                        >
                            <Quote className="mb-6 h-10 w-10 text-primary-200" />
                            <blockquote className="font-heading text-xl leading-relaxed text-gray-800 sm:text-2xl">
                                &ldquo;{testimonials[current].quote}&rdquo;
                            </blockquote>
                            <div className="mt-8 flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-2xl">
                                    {testimonials[current].flag}
                                </div>
                                <div>
                                    <div className="font-semibold text-gray-900">
                                        {testimonials[current].name}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        {testimonials[current].company} ·{" "}
                                        {testimonials[current].country}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation */}
                    <div className="mt-8 flex items-center justify-center gap-4">
                        <button
                            onClick={prev}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition-all hover:border-primary-300 hover:text-primary-600"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>

                        {/* Dots */}
                        <div className="flex gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrent(i)}
                                    className={`h-2.5 rounded-full transition-all ${i === current
                                            ? "w-8 bg-primary-600"
                                            : "w-2.5 bg-gray-300 hover:bg-gray-400"
                                        }`}
                                    aria-label={`Go to testimonial ${i + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm transition-all hover:border-primary-300 hover:text-primary-600"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
