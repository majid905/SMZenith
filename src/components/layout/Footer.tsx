"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";

const footerLinks = {
  Services: [
    "AI Automation",
    "Chatbot Development",
    "Web Development",
    "E-commerce Solutions",
    "SEO Optimization",
    "CRM Dashboard",
  ],
  Company: ["About Us", "Portfolio", "Pricing", "Blog", "Careers", "Contact"],
  Support: [
    "Documentation",
    "Help Center",
    "Terms of Service",
    "Privacy Policy",
    "Refund Policy",
    "FAQ",
  ],
};

const socials = [
  { icon: FaFacebookF, href: "#" },
  { icon: FaTwitter, href: "#" },
  { icon: FaLinkedinIn, href: "#" },
  { icon: FaInstagram, href: "#" },
  { icon: FaYoutube, href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Image
              src="/logo.png"
              alt="SMZenith"
              width={180}
              height={45}
              className="h-10 w-auto brightness-200 mb-6"
            />
            <p className="max-w-sm text-gray-400 leading-relaxed mb-6">
              Building Smarter Digital Solutions. We help businesses automate,
              scale, and dominate their market with cutting-edge AI and web
              technologies.
            </p>
            <div className="flex gap-3">
              {socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-gray-400 hover:bg-royal hover:text-white transition-all duration-300"
                >
                  <social.icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-400 hover:text-teal transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div className="flex flex-wrap gap-6 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <HiMail className="text-teal" /> hello@smzenith.com
              </span>
              <span className="flex items-center gap-2">
                <HiPhone className="text-teal" /> +880 1234-567890
              </span>
              <span className="flex items-center gap-2">
                <HiLocationMarker className="text-teal" /> Dhaka, Bangladesh
              </span>
            </div>
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} SMZenith. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
