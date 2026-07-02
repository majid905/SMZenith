"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "We deep-dive into your business goals, target audience, and technical requirements to craft a winning strategy.",
    color: "from-royal to-blue-400",
  },
  {
    number: "02",
    title: "Design & Prototype",
    description: "Our designers create stunning wireframes and interactive prototypes that bring your vision to life.",
    color: "from-teal to-emerald-400",
  },
  {
    number: "03",
    title: "Development & Testing",
    description: "Agile development with continuous testing ensures clean, scalable, and bug-free code delivery.",
    color: "from-violet-500 to-purple-400",
  },
  {
    number: "04",
    title: "Launch & Optimize",
    description: "We deploy your solution, monitor performance, and continuously optimize for maximum results.",
    color: "from-orange-500 to-amber-400",
  },
];

export default function Process() {
  return (
    <section className="relative py-24 lg:py-32 bg-navy overflow-hidden">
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

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Process"
          title="How We Build Success"
          subtitle="A proven 4-step methodology that delivers exceptional results on time, every time."
          light
        />

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 hidden h-px bg-gradient-to-r from-transparent via-white/20 to-transparent lg:block" />

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group relative text-center"
              >
                <div className="relative mx-auto mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} shadow-lg transition-transform`}
                  >
                    <span className="text-2xl font-bold text-white">{step.number}</span>
                  </motion.div>
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
