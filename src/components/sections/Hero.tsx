"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Globe, Award, TrendingUp, Clock } from "lucide-react";

const trustIndicators = [
    { icon: Clock, value: "15+", label: "Years Experience" },
    { icon: Globe, value: "50+", label: "Countries Served" },
    { icon: Award, value: "100%", label: "Quality Assured" },
    { icon: TrendingUp, value: "500+", label: "Happy Clients" },
];

export default function Hero() {
    const scrollTo = (id: string) => {
        const el = document.querySelector(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section id="home" className="relative min-h-screen overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80"
                    alt="Lush green agricultural fields in India"
                    fill
                    className="object-cover"
                    priority
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-primary-900/80 via-primary-900/60 to-primary-900/90" />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-4 py-32 text-center sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl"
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-white/10 px-4 py-2 backdrop-blur-sm"
                    >
                        <span className="h-2 w-2 rounded-full bg-accent-400" />
                        <span className="text-sm font-medium text-accent-200">
                            Trusted Export Partner Since 2009
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                        Premium{" "}
                        <span className="bg-gradient-to-r from-accent-300 to-accent-500 bg-clip-text text-transparent">
                            Agro &amp; Textile
                        </span>{" "}
                        Exports from India
                    </h1>

                    {/* Subheadline */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-100 sm:text-xl"
                    >
                        From the fertile plains of Champaran to global markets — we deliver
                        India&apos;s finest agricultural products and handcrafted textiles
                        with uncompromising quality.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
                    >
                        <button
                            onClick={() => scrollTo("#contact")}
                            className="group flex items-center gap-2 rounded-xl bg-accent-400 px-8 py-4 text-base font-semibold text-primary-900 shadow-xl transition-all hover:bg-accent-300 hover:shadow-accent-400/25"
                        >
                            Get a Quote
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </button>
                        <button
                            onClick={() => scrollTo("#products")}
                            className="flex items-center gap-2 rounded-xl border-2 border-white/30 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/10"
                        >
                            View Products
                        </button>
                    </motion.div>
                </motion.div>

                {/* Trust Indicators */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="mt-20 grid w-full max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4"
                >
                    {trustIndicators.map(({ icon: Icon, value, label }) => (
                        <div
                            key={label}
                            className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-colors hover:bg-white/10"
                        >
                            <Icon className="mx-auto mb-2 h-6 w-6 text-accent-400" />
                            <div className="font-heading text-2xl font-bold text-white sm:text-3xl">
                                {value}
                            </div>
                            <div className="mt-1 text-xs text-primary-200 sm:text-sm">
                                {label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-warm-50 to-transparent" />
        </section>
    );
}
