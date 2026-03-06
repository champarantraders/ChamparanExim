"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: "info@champarantraders.com",
        href: "mailto:info@champarantraders.com",
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+91 98765 43210",
        href: "tel:+919876543210",
    },
    {
        icon: MapPin,
        label: "Address",
        value: "Motihari, East Champaran, Bihar, India — 845401",
        href: "#",
    },
    {
        icon: Clock,
        label: "Business Hours",
        value: "Mon – Sat: 9:00 AM – 6:00 PM IST",
        href: "#",
    },
];

export default function Contact() {
    return (
        <section id="contact" className="bg-white py-24 lg:py-32">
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
                        Contact Us
                    </span>
                    <h2 className="font-heading text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                        Let&apos;s Start a{" "}
                        <span className="text-secondary-500">Conversation</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
                        Ready to source premium Indian products? Fill out the form below and
                        our trade team will get back to you within 24 hours.
                    </p>
                </motion.div>

                <div className="grid gap-12 lg:grid-cols-5">
                    {/* Contact Info Sidebar */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-6 lg:col-span-2"
                    >
                        {contactInfo.map(({ icon: Icon, label, value, href }) => (
                            <a
                                key={label}
                                href={href}
                                className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-warm-50 p-5 transition-all hover:border-primary-200 hover:shadow-md"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-600 transition-colors group-hover:bg-primary-600 group-hover:text-white">
                                    <Icon className="h-5 w-5" />
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-gray-500">
                                        {label}
                                    </div>
                                    <div className="mt-0.5 font-medium text-gray-900">
                                        {value}
                                    </div>
                                </div>
                            </a>
                        ))}

                        {/* CTA */}
                        <div className="rounded-xl bg-gradient-to-br from-primary-700 to-primary-900 p-6 text-white">
                            <Send className="mb-3 h-8 w-8 text-accent-300" />
                            <h4 className="font-heading text-lg font-bold">
                                Need a Quick Quote?
                            </h4>
                            <p className="mt-2 text-sm leading-relaxed text-primary-200">
                                Email us directly at{" "}
                                <a
                                    href="mailto:export@champarantraders.com"
                                    className="font-semibold text-accent-300 underline"
                                >
                                    export@champarantraders.com
                                </a>{" "}
                                with your product requirements and we&apos;ll respond with a
                                detailed quotation.
                            </p>
                        </div>
                    </motion.div>

                    {/* Contact Form (Google Form Iframe) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="lg:col-span-3"
                    >
                        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-warm-50 shadow-sm">
                            {/* 
                Replace the Google Form URL below with your actual Google Form embed URL.
                To get the embed URL:
                1. Open your Google Form
                2. Click "Send" → click the embed icon (</>)
                3. Copy the src URL from the iframe code
              */}
                            <iframe
                                src="https://docs.google.com/forms/d/e/1FAIpQLSe000000000000000000000000000000000/viewform?embedded=true"
                                width="100%"
                                height="700"
                                className="border-0"
                                title="Contact Form - Champaran Traders"
                                loading="lazy"
                            >
                                Loading form…
                            </iframe>
                        </div>
                        <p className="mt-4 text-center text-sm text-gray-500">
                            Your information is secure and will never be shared with third
                            parties.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
