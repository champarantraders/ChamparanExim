"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
    Wheat,
    Leaf,
    Flame,
    Apple,
    Cherry,
    Sprout,
    Bean,
    Droplets,
    Shirt,
    Ribbon,
    Palette,
    ScissorsIcon,
    Home,
    Gem,
    HandMetal,
} from "lucide-react";
import { type LucideIcon } from "lucide-react";

interface SubProduct {
    name: string;
    icon: LucideIcon;
}

interface ProductCategory {
    title: string;
    description: string;
    image: string;
    gradient: string;
    borderColor: string;
    tagColor: string;
    products: SubProduct[];
}

const categories: ProductCategory[] = [
    {
        title: "Agricultural Products",
        description:
            "Premium-quality grains, pulses, spices, and organic produce sourced directly from India's most fertile farmlands.",
        image:
            "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80",
        gradient: "from-primary-700 to-primary-900",
        borderColor: "border-primary-200",
        tagColor: "bg-primary-50 text-primary-700",
        products: [
            { name: "Rice & Grains", icon: Wheat },
            { name: "Pulses & Legumes", icon: Bean },
            { name: "Spices", icon: Flame },
            { name: "Fresh Vegetables", icon: Sprout },
            { name: "Fruits", icon: Apple },
            { name: "Organic Produce", icon: Leaf },
            { name: "Seeds", icon: Cherry },
            { name: "Honey", icon: Droplets },
        ],
    },
    {
        title: "Textile Products",
        description:
            "Exquisite Indian fabrics and handcrafted textiles — from premium cotton and silk to traditional handloom weaves and garments.",
        image:
            "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80",
        gradient: "from-secondary-600 to-secondary-800",
        borderColor: "border-secondary-200",
        tagColor: "bg-secondary-50 text-secondary-700",
        products: [
            { name: "Cotton Fabrics", icon: Shirt },
            { name: "Silk", icon: Ribbon },
            { name: "Handloom", icon: Palette },
            { name: "Garments", icon: ScissorsIcon },
            { name: "Home Textiles", icon: Home },
            { name: "Traditional Wear", icon: Gem },
            { name: "Handicrafts", icon: HandMetal },
        ],
    },
];

export default function Products() {
    return (
        <section id="products" className="bg-white py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16 text-center"
                >
                    <span className="mb-3 inline-block rounded-full bg-secondary-50 px-4 py-1.5 text-sm font-semibold text-secondary-600">
                        Our Products
                    </span>
                    <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                        India&apos;s Finest,{" "}
                        <span className="text-secondary-500">Delivered Worldwide</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
                        We curate and export the best of Indian agriculture and textile
                        craftsmanship to discerning buyers around the globe.
                    </p>
                </motion.div>

                {/* Category Cards */}
                <div className="grid gap-10 lg:grid-cols-2">
                    {categories.map((cat, catIdx) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: catIdx * 0.15 }}
                            className={`group overflow-hidden rounded-2xl border ${cat.borderColor} bg-white shadow-sm transition-all hover:shadow-xl`}
                        >
                            {/* Card Image */}
                            <div className="relative h-56 overflow-hidden">
                                <Image
                                    src={cat.image}
                                    alt={cat.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                                <div
                                    className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} opacity-70`}
                                />
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <h3 className="font-heading text-2xl font-bold text-white">
                                        {cat.title}
                                    </h3>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-6">
                                <p className="mb-5 text-gray-600">{cat.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {cat.products.map(({ name, icon: Icon }) => (
                                        <span
                                            key={name}
                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all hover:shadow-md ${cat.tagColor}`}
                                        >
                                            <Icon className="h-3.5 w-3.5" />
                                            {name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
