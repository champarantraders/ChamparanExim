"use client";

import { motion } from "framer-motion";
import {
    ShieldCheck,
    Truck,
    BadgeDollarSign,
    Heart,
    FileCheck,
    Settings,
} from "lucide-react";

const features = [
    {
        icon: ShieldCheck,
        title: "Quality Assurance",
        description:
            "ISO 9001 certified processes with rigorous multi-stage quality testing in every shipment.",
        color: "from-primary-500 to-primary-700",
        bgLight: "bg-primary-50",
        textColor: "text-primary-600",
    },
    {
        icon: Truck,
        title: "Timely Delivery",
        description:
            "Reliable global logistics network ensuring on-time delivery to any port worldwide.",
        color: "from-secondary-400 to-secondary-600",
        bgLight: "bg-secondary-50",
        textColor: "text-secondary-500",
    },
    {
        icon: BadgeDollarSign,
        title: "Competitive Pricing",
        description:
            "Direct sourcing from farmers and artisans eliminates middlemen for the best value.",
        color: "from-accent-400 to-accent-600",
        bgLight: "bg-accent-50",
        textColor: "text-accent-600",
    },
    {
        icon: Heart,
        title: "Ethical Sourcing",
        description:
            "Fair trade practices, sustainable farming partnerships, and community development.",
        color: "from-primary-500 to-primary-700",
        bgLight: "bg-primary-50",
        textColor: "text-primary-600",
    },
    {
        icon: FileCheck,
        title: "Full Documentation",
        description:
            "Complete export compliance — phytosanitary certificates, customs, and shipping docs.",
        color: "from-secondary-400 to-secondary-600",
        bgLight: "bg-secondary-50",
        textColor: "text-secondary-500",
    },
    {
        icon: Settings,
        title: "Custom Solutions",
        description:
            "Flexible order sizes, private labelling, custom packaging, and tailored blends.",
        color: "from-accent-400 to-accent-600",
        bgLight: "bg-accent-50",
        textColor: "text-accent-600",
    },
];

export default function WhyUs() {
    return (
        <section id="why-us" className="bg-warm-50 py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <span className="mb-3 inline-block rounded-full bg-accent-100 px-4 py-1.5 text-sm font-semibold text-accent-700">
                        Why Choose Us
                    </span>
                    <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                        Your Trusted{" "}
                        <span className="text-primary-600">Export Partner</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
                        Six pillars that make Champaran Traders the preferred choice for
                        importers worldwide.
                    </p>
                </motion.div>

                {/* Feature Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >
                            {/* Icon */}
                            <div
                                className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl ${feature.bgLight} ${feature.textColor} transition-transform duration-300 group-hover:scale-110`}
                            >
                                <feature.icon className="h-7 w-7" />
                            </div>

                            <h3 className="mb-2 font-heading text-xl font-bold text-gray-900">
                                {feature.title}
                            </h3>
                            <p className="leading-relaxed text-gray-600">
                                {feature.description}
                            </p>

                            {/* Hover gradient strip */}
                            <div
                                className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${feature.color} origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100`}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
