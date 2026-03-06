"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf } from "lucide-react";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Why Us", href: "#why-us" },
    { label: "Global Reach", href: "#global-reach" },
    { label: "Contact", href: "#contact" },
];

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (href: string) => {
        setIsMobileOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? "bg-white/95 backdrop-blur-md shadow-lg"
                    : "bg-transparent"
                }`}
        >
            <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between md:h-20">
                    {/* Logo */}
                    <button
                        onClick={() => scrollToSection("#home")}
                        className="flex items-center gap-2"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-white">
                            <Leaf className="h-6 w-6" />
                        </div>
                        <div className="flex flex-col">
                            <span
                                className={`font-heading text-lg font-bold leading-tight ${isScrolled ? "text-primary-800" : "text-white"
                                    }`}
                            >
                                Champaran
                            </span>
                            <span
                                className={`text-xs font-medium tracking-widest uppercase ${isScrolled ? "text-secondary-500" : "text-accent-300"
                                    }`}
                            >
                                Traders
                            </span>
                        </div>
                    </button>

                    {/* Desktop Nav */}
                    <div className="hidden items-center gap-1 md:flex">
                        {navLinks.map((link) => (
                            <button
                                key={link.href}
                                onClick={() => scrollToSection(link.href)}
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${isScrolled
                                        ? "text-gray-700 hover:bg-primary-50 hover:text-primary-700"
                                        : "text-white/90 hover:bg-white/10 hover:text-white"
                                    }`}
                            >
                                {link.label}
                            </button>
                        ))}
                        <button
                            onClick={() => scrollToSection("#contact")}
                            className="ml-3 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-700 hover:shadow-lg"
                        >
                            Get Quote
                        </button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        className={`md:hidden rounded-lg p-2 transition-colors ${isScrolled
                                ? "text-gray-700 hover:bg-gray-100"
                                : "text-white hover:bg-white/10"
                            }`}
                        aria-label="Toggle menu"
                    >
                        {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden border-t border-gray-100 bg-white shadow-xl md:hidden"
                    >
                        <div className="space-y-1 px-4 py-4">
                            {navLinks.map((link) => (
                                <button
                                    key={link.href}
                                    onClick={() => scrollToSection(link.href)}
                                    className="block w-full rounded-lg px-4 py-3 text-left text-base font-medium text-gray-700 transition-colors hover:bg-primary-50 hover:text-primary-700"
                                >
                                    {link.label}
                                </button>
                            ))}
                            <button
                                onClick={() => scrollToSection("#contact")}
                                className="mt-2 w-full rounded-lg bg-primary-600 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-primary-700"
                            >
                                Get Quote
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
