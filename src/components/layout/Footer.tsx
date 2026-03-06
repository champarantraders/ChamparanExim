import {
    Leaf,
    Mail,
    Phone,
    MapPin,
    Facebook,
    Twitter,
    Linkedin,
    Instagram,
} from "lucide-react";

const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Why Choose Us", href: "#why-us" },
    { label: "Global Reach", href: "#global-reach" },
    { label: "Contact", href: "#contact" },
];

const productLinks = [
    "Rice & Grains",
    "Pulses & Legumes",
    "Spices",
    "Cotton Fabrics",
    "Silk & Handloom",
    "Garments",
];

const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer() {
    return (
        <footer className="bg-primary-900 text-white">
            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-white">
                                <Leaf className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-heading text-lg font-bold">Champaran</h3>
                                <p className="text-xs tracking-widest text-primary-300 uppercase">
                                    Traders
                                </p>
                            </div>
                        </div>
                        <p className="leading-relaxed text-primary-200">
                            Premium agricultural products and textiles exported from India to
                            the world. Committed to quality, sustainability, and global
                            partnerships.
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-800 text-primary-300 transition-all hover:bg-primary-600 hover:text-white"
                                >
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="mb-4 font-heading text-lg font-semibold">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-primary-200 transition-colors hover:text-accent-400"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h4 className="mb-4 font-heading text-lg font-semibold">
                            Our Products
                        </h4>
                        <ul className="space-y-3">
                            {productLinks.map((product) => (
                                <li key={product}>
                                    <a
                                        href="#products"
                                        className="text-primary-200 transition-colors hover:text-accent-400"
                                    >
                                        {product}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="mb-4 font-heading text-lg font-semibold">
                            Contact Us
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
                                <span className="text-primary-200">
                                    Motihari, East Champaran,
                                    <br />
                                    Bihar, India — 845401
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 shrink-0 text-accent-400" />
                                <a
                                    href="tel:+919876543210"
                                    className="text-primary-200 transition-colors hover:text-accent-400"
                                >
                                    +91 98765 43210
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 shrink-0 text-accent-400" />
                                <a
                                    href="mailto:info@champarantraders.com"
                                    className="text-primary-200 transition-colors hover:text-accent-400"
                                >
                                    info@champarantraders.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-primary-800">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:px-6 md:flex-row lg:px-8">
                    <p className="text-sm text-primary-300">
                        © {new Date().getFullYear()} Champaran Traders. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-primary-300">
                        <a href="#" className="transition-colors hover:text-accent-400">
                            Privacy Policy
                        </a>
                        <a href="#" className="transition-colors hover:text-accent-400">
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
