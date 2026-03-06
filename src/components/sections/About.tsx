"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Globe, Users, CheckCircle, HeadphonesIcon } from "lucide-react";

const stats = [
    { icon: Globe, value: "50+", label: "Countries Served", color: "text-primary-600" },
    { icon: Users, value: "500+", label: "Happy Clients", color: "text-secondary-500" },
    { icon: CheckCircle, value: "100%", label: "Quality Assured", color: "text-primary-600" },
    { icon: HeadphonesIcon, value: "24/7", label: "Support Available", color: "text-secondary-500" },
];

const values = [
    "Sustainable and ethical sourcing practices",
    "Direct farmer and artisan partnerships",
    "State-of-the-art quality testing laboratories",
    "Full export documentation and compliance support",
    "Flexible order quantities for businesses of all sizes",
];

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5 },
    }),
};

export default function About() {
    return (
        <section id="about" className="bg-warm-50 py-24 lg:py-32">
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
                        About Us
                    </span>
                    <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                        Rooted in <span className="text-primary-600">Tradition</span>,
                        <br />
                        Growing <span className="text-secondary-500">Globally</span>
                    </h2>
                </motion.div>

                {/* Content Grid */}
                <div className="grid items-center gap-16 lg:grid-cols-2">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80"
                                alt="Champaran Traders warehouse and operations facility"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                        {/* Accent card */}
                        <div className="absolute -bottom-6 -right-6 rounded-xl border border-accent-200 bg-white p-5 shadow-xl">
                            <div className="font-heading text-3xl font-bold text-primary-700">
                                15+
                            </div>
                            <div className="text-sm text-gray-600">Years of Excellence</div>
                        </div>
                    </motion.div>

                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="font-heading text-2xl font-bold text-gray-900 lg:text-3xl">
                            From the Heart of Bihar to the World
                        </h3>
                        <p className="mt-4 leading-relaxed text-gray-600">
                            Founded in Motihari, East Champaran, our company bridges India&apos;s
                            rich agricultural heritage with global markets. We work directly
                            with local farmers and artisans to bring the finest products to
                            international buyers.
                        </p>
                        <p className="mt-4 leading-relaxed text-gray-600">
                            Our mission is to elevate Indian produce and craftsmanship on the
                            world stage while ensuring fair trade practices and sustainable
                            growth for every partner in our supply chain.
                        </p>

                        {/* Values list */}
                        <ul className="mt-6 space-y-3">
                            {values.map((item, i) => (
                                <motion.li
                                    key={i}
                                    custom={i}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={fadeInUp}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" />
                                    <span className="text-gray-700">{item}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                {/* Stats Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-20 grid grid-cols-2 gap-6 sm:grid-cols-4"
                >
                    {stats.map(({ icon: Icon, value, label, color }) => (
                        <div
                            key={label}
                            className="group rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                        >
                            <Icon className={`mx-auto mb-3 h-8 w-8 ${color}`} />
                            <div className="font-heading text-3xl font-bold text-gray-900">
                                {value}
                            </div>
                            <div className="mt-1 text-sm text-gray-500">{label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
