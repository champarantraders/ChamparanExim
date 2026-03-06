"use client";

import { motion } from "framer-motion";

const countries = [
    { name: "United States", flag: "🇺🇸", region: "Americas" },
    { name: "United Kingdom", flag: "🇬🇧", region: "Europe" },
    { name: "UAE", flag: "🇦🇪", region: "Middle East" },
    { name: "Singapore", flag: "🇸🇬", region: "Asia" },
    { name: "Australia", flag: "🇦🇺", region: "Oceania" },
    { name: "Canada", flag: "🇨🇦", region: "Americas" },
    { name: "Germany", flag: "🇩🇪", region: "Europe" },
    { name: "France", flag: "🇫🇷", region: "Europe" },
    { name: "Japan", flag: "🇯🇵", region: "Asia" },
    { name: "South Korea", flag: "🇰🇷", region: "Asia" },
    { name: "Brazil", flag: "🇧🇷", region: "Americas" },
    { name: "South Africa", flag: "🇿🇦", region: "Africa" },
];

export default function GlobalReach() {
    return (
        <section id="global-reach" className="bg-primary-900 py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <span className="mb-3 inline-block rounded-full bg-primary-800 px-4 py-1.5 text-sm font-semibold text-accent-300">
                        Global Reach
                    </span>
                    <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                        Exporting to{" "}
                        <span className="bg-gradient-to-r from-accent-300 to-accent-500 bg-clip-text text-transparent">
                            50+ Countries
                        </span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-200">
                        Our logistics network spans six continents, ensuring reliable
                        delivery to major ports and markets around the world.
                    </p>
                </motion.div>

                {/* Country Grid */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {countries.map((country, i) => (
                        <motion.div
                            key={country.name}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: i * 0.05 }}
                            className="group flex flex-col items-center gap-3 rounded-xl border border-primary-700 bg-primary-800/50 p-5 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-accent-400/50 hover:bg-primary-800"
                        >
                            <span className="text-4xl transition-transform duration-300 group-hover:scale-125">
                                {country.flag}
                            </span>
                            <div className="text-center">
                                <div className="text-sm font-semibold text-white">
                                    {country.name}
                                </div>
                                <div className="text-xs text-primary-300">{country.region}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-12 text-center text-primary-300"
                >
                    …and many more. We ship to any destination worldwide.{" "}
                    <a
                        href="#contact"
                        className="font-semibold text-accent-400 underline decoration-accent-400/30 transition-colors hover:text-accent-300"
                    >
                        Contact us
                    </a>{" "}
                    for your region.
                </motion.p>
            </div>
        </section>
    );
}
