"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  HiMail,
  HiPhone,
  HiLocationMarker,
  HiClock,
} from "react-icons/hi";
import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";

const contactInfo = [
  {
    icon: <HiMail className="h-5 w-5" />,
    title: "Email Us",
    value: "hello@smzenith.com",
    link: "mailto:hello@smzenith.com",
  },
  {
    icon: <HiPhone className="h-5 w-5" />,
    title: "Call Us",
    value: "+880 1234-567890",
    link: "tel:+8801234567890",
  },
  {
    icon: <FaWhatsapp className="h-5 w-5" />,
    title: "WhatsApp",
    value: "+880 1234-567890",
    link: "https://wa.me/8801234567890",
  },
  {
    icon: <HiLocationMarker className="h-5 w-5" />,
    title: "Location",
    value: "Dhaka, Bangladesh",
    link: "#",
  },
];

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          subject: data.get("subject"),
          message: data.get("message"),
        }),
      });

      if (res.ok) {
        setSuccess(true);
        form.reset();
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch {
      // silently handle
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Contact"
          title="Let's Build Something Great"
          subtitle="Ready to transform your business? Get in touch and let's discuss your project."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((info, i) => (
              <motion.a
                key={i}
                href={info.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 5 }}
                className="group flex items-start gap-4 rounded-xl border border-border p-5 transition-all hover:border-royal/20 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal/10 text-royal transition-all group-hover:bg-royal group-hover:text-white">
                  {info.icon}
                </div>
                <div>
                  <div className="text-sm font-medium text-text-muted">{info.title}</div>
                  <div className="font-semibold text-navy">{info.value}</div>
                </div>
              </motion.a>
            ))}

            <div className="rounded-xl border border-border p-5">
              <div className="flex items-center gap-2 mb-3">
                <HiClock className="h-5 w-5 text-royal" />
                <span className="font-semibold text-navy">Business Hours</span>
              </div>
              <div className="space-y-1 text-sm text-text-secondary">
                <p>Saturday - Thursday: 9:00 AM - 8:00 PM</p>
                <p>Friday: Closed</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-white p-8 shadow-sm"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-navy">
                    Full Name *
                  </label>
                  <input
                    name="name"
                    required
                    className="w-full rounded-xl border border-border bg-surface-dark px-4 py-3 text-sm text-navy outline-none transition-all focus:border-royal focus:ring-2 focus:ring-royal/10"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-navy">
                    Email Address *
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-border bg-surface-dark px-4 py-3 text-sm text-navy outline-none transition-all focus:border-royal focus:ring-2 focus:ring-royal/10"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-navy">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    className="w-full rounded-xl border border-border bg-surface-dark px-4 py-3 text-sm text-navy outline-none transition-all focus:border-royal focus:ring-2 focus:ring-royal/10"
                    placeholder="+880 1234-567890"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-navy">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    required
                    className="w-full rounded-xl border border-border bg-surface-dark px-4 py-3 text-sm text-navy outline-none transition-all focus:border-royal focus:ring-2 focus:ring-royal/10"
                  >
                    <option value="">Select a subject</option>
                    <option>Website Development</option>
                    <option>AI Automation</option>
                    <option>Chatbot Development</option>
                    <option>E-commerce Development</option>
                    <option>CRM Dashboard</option>
                    <option>SEO Optimization</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-navy">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-xl border border-border bg-surface-dark px-4 py-3 text-sm text-navy outline-none transition-all focus:border-royal focus:ring-2 focus:ring-royal/10 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="mt-6 w-full rounded-xl bg-royal py-4 font-semibold text-white shadow-lg shadow-royal/25 transition-all hover:bg-royal-dark disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
              </motion.button>

              {success && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-center text-sm font-medium text-teal-dark"
                >
                  Message sent successfully! We will get back to you within 24 hours.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
