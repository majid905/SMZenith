"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

const techCategories = [
  {
    title: "Frontend",
    techs: [
      { name: "React", color: "#61DAFB" },
      { name: "Next.js", color: "#000000" },
      { name: "Vue.js", color: "#4FC08D" },
      { name: "Angular", color: "#DD0031" },
      { name: "Tailwind", color: "#06B6D4" },
      { name: "TypeScript", color: "#3178C6" },
    ],
  },
  {
    title: "Backend",
    techs: [
      { name: "Node.js", color: "#339933" },
      { name: "Python", color: "#3776AB" },
      { name: "Laravel", color: "#FF2D20" },
      { name: "Django", color: "#092E20" },
      { name: "Express", color: "#000000" },
      { name: "FastAPI", color: "#009688" },
    ],
  },
  {
    title: "Database",
    techs: [
      { name: "MySQL", color: "#4479A1" },
      { name: "PostgreSQL", color: "#336791" },
      { name: "MongoDB", color: "#47A248" },
      { name: "Redis", color: "#DC382D" },
      { name: "Firebase", color: "#FFCA28" },
      { name: "Prisma", color: "#2D3748" },
    ],
  },
  {
    title: "AI & Cloud",
    techs: [
      { name: "OpenAI", color: "#412991" },
      { name: "Claude", color: "#D97706" },
      { name: "AWS", color: "#FF9900" },
      { name: "Vercel", color: "#000000" },
      { name: "Docker", color: "#2496ED" },
      { name: "n8n", color: "#EA4B71" },
    ],
  },
];

export default function Technologies() {
  return (
    <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Tech Stack"
          title="Technologies We Master"
          subtitle="We use the latest and most reliable technologies to build scalable, high-performance solutions."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {techCategories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-white p-6"
            >
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-text-muted">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {category.techs.map((tech, j) => (
                  <motion.div
                    key={j}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-2.5 rounded-xl bg-surface-dark p-3 transition-shadow hover:shadow-md cursor-default"
                  >
                    <div
                      className="h-3 w-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: tech.color }}
                    />
                    <span className="text-sm font-medium text-navy truncate">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
