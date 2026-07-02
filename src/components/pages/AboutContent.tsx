"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { HiCheck } from "react-icons/hi";

const stats = [
  { value: "200+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "15+", label: "Team Members" },
  { value: "5+", label: "Years Experience" },
];

const values = [
  {
    title: "Innovation First",
    description: "We stay ahead of technology trends to deliver cutting-edge solutions.",
  },
  {
    title: "Client-Centric",
    description: "Every decision we make is guided by what delivers the most value to our clients.",
  },
  {
    title: "Quality Obsessed",
    description: "We never compromise on code quality, design, or performance.",
  },
  {
    title: "Transparent",
    description: "Honest communication, clear pricing, and no hidden surprises.",
  },
];

const team = [
  { name: "Majid Hasan", role: "Founder & CEO", initial: "M" },
  { name: "Arif Rahman", role: "Lead Developer", initial: "A" },
  { name: "Nusrat Jahan", role: "UI/UX Designer", initial: "N" },
  { name: "Fahim Ahmed", role: "AI Engineer", initial: "F" },
  { name: "Tasnia Islam", role: "Project Manager", initial: "T" },
  { name: "Rakib Hossain", role: "Full-Stack Developer", initial: "R" },
];

export default function AboutContent() {
  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 right-1/4 h-72 w-72 rounded-full bg-royal/20 blur-[100px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 inline-block rounded-full bg-royal/20 px-4 py-1.5 text-sm font-semibold text-royal-light">
              About SMZenith
            </span>
            <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl mb-6">
              Building Smarter<br />
              <span className="gradient-text">Digital Solutions</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-gray-400 leading-relaxed">
              We are a team of passionate developers, designers, and AI engineers
              dedicated to transforming businesses through technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-8 z-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl bg-white p-6 text-center shadow-xl border border-border"
              >
                <div className="text-3xl font-bold text-royal">{stat.value}</div>
                <div className="mt-1 text-sm text-text-secondary">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="mb-4 inline-block rounded-full bg-royal/10 px-4 py-1.5 text-sm font-semibold text-royal uppercase">
                Our Story
              </span>
              <h2 className="text-3xl font-bold text-navy sm:text-4xl mb-6">
                From a Vision to a Leading Digital Agency
              </h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                SMZenith was founded with a simple mission: to make advanced
                technology accessible to businesses of all sizes. We saw companies
                struggling with outdated systems, manual processes, and poor online
                presence — and we knew we could help.
              </p>
              <p className="text-text-secondary leading-relaxed mb-6">
                Today, we&apos;ve grown into a full-service digital agency
                specializing in AI automation, chatbot development, and premium web
                solutions. Our team has delivered 200+ projects across 15+
                industries worldwide.
              </p>
              <div className="space-y-3">
                {[
                  "Dedicated team for every project",
                  "Agile development methodology",
                  "24/7 support and maintenance",
                  "Transparent pricing, no hidden fees",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <HiCheck className="h-5 w-5 text-teal flex-shrink-0" />
                    <span className="text-text-secondary">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/about/team.jpg"
                  alt="SMZenith Team"
                  width={600}
                  height={400}
                  className="object-cover w-full"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-royal p-6 text-white shadow-xl">
                <div className="text-3xl font-bold">5+</div>
                <div className="text-sm text-blue-200">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-surface-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Values"
            title="What Drives Us"
            subtitle="The principles that guide everything we build."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl bg-white border border-border p-7 transition-shadow hover:shadow-xl"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-royal/10 text-xl font-bold text-royal">
                  0{i + 1}
                </div>
                <h3 className="mb-2 text-lg font-bold text-navy">{value.title}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Team"
            title="Meet the Experts"
            subtitle="A talented team of developers, designers, and strategists."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-border bg-white p-8 text-center transition-all hover:shadow-xl hover:border-royal/20"
              >
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-royal to-teal text-2xl font-bold text-white">
                  {member.initial}
                </div>
                <h3 className="text-lg font-bold text-navy">{member.name}</h3>
                <p className="mt-1 text-sm text-text-secondary">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy text-center">
        <div className="mx-auto max-w-3xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">
              Ready to Work With Us?
            </h2>
            <p className="text-gray-400 mb-8">
              Let&apos;s discuss your project and find the perfect solution for your business.
            </p>
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-full bg-royal px-8 py-4 font-semibold text-white shadow-xl shadow-royal/30"
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
