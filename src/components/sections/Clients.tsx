"use client";

import { motion } from "framer-motion";

const clients = [
  "TechVentures", "DataFlow", "GrowthLab", "CloudScale",
  "NexGen AI", "FastTrack", "InnovateCo", "DigitalPrime",
  "SmartScale", "VisionTech", "AlphaWorks", "CoreLogic",
];

export default function Clients() {
  return (
    <section className="py-16 bg-surface-dark border-y border-border-light overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-10 text-center text-sm font-semibold uppercase tracking-widest text-text-muted">
          Trusted by 200+ businesses worldwide
        </p>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-surface-dark to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-surface-dark to-transparent z-10" />

          <motion.div
            animate={{ x: [0, -1200] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-12"
          >
            {[...clients, ...clients].map((client, i) => (
              <div
                key={i}
                className="flex-shrink-0 flex items-center justify-center h-12 px-8 rounded-lg bg-white border border-border"
              >
                <span className="text-lg font-bold text-navy/30 whitespace-nowrap">
                  {client}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
