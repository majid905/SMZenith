"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { HiStar, HiChevronLeft, HiChevronRight } from "react-icons/hi";

interface TestimonialData {
  id: number;
  name: string;
  role: string;
  company?: string | null;
  content: string;
  rating: number;
}

interface TestimonialsProps {
  testimonials: TestimonialData[];
}

const defaultTestimonials: TestimonialData[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO",
    company: "TechVentures",
    content: "SMZenith transformed our entire digital infrastructure. Their AI automation saved us 40 hours per week and increased our conversion rate by 300%. Absolutely world-class team.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Founder",
    company: "DataFlow Inc",
    content: "The CRM dashboard they built is phenomenal. Our sales team productivity doubled within the first month. Professional, responsive, and incredibly talented developers.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Marketing Director",
    company: "GrowthLab",
    content: "Their SEO and automation expertise is unmatched. We went from page 10 to page 1 in 3 months. The WhatsApp bot alone generates 50+ qualified leads daily.",
    rating: 5,
  },
  {
    id: 4,
    name: "David Kim",
    role: "CTO",
    company: "CloudScale",
    content: "Outstanding e-commerce platform development. The site handles 10K+ concurrent users with zero downtime. Their attention to performance optimization is remarkable.",
    rating: 5,
  },
  {
    id: 5,
    name: "Lisa Wang",
    role: "Operations Manager",
    company: "FastTrack Logistics",
    content: "The booking system SMZenith built streamlined our entire operations. Customer satisfaction went up 45% and no-shows dropped by 60%. Best investment we made.",
    rating: 5,
  },
  {
    id: 6,
    name: "James Martinez",
    role: "Startup Founder",
    company: "NexGen AI",
    content: "They built our AI chatbot from scratch and it now handles 80% of customer support queries autonomously. Reduced our support costs by 65%. Highly recommended.",
    rating: 5,
  },
];

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const data = testimonials.length > 0 ? testimonials : defaultTestimonials;
  const [current, setCurrent] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 bg-surface-dark overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Testimonials"
          title="Trusted by Industry Leaders"
          subtitle="See what our clients say about working with SMZenith."
        />

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {data
                .slice(current * itemsPerPage, (current + 1) * itemsPerPage)
                .map((t) => (
                  <motion.div
                    key={t.id}
                    whileHover={{ y: -5 }}
                    className="rounded-2xl border border-border bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
                  >
                    <div className="mb-4 flex gap-1">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <HiStar key={j} className="h-5 w-5 text-amber-400" />
                      ))}
                    </div>

                    <p className="mb-6 text-text-secondary leading-relaxed italic">
                      &ldquo;{t.content}&rdquo;
                    </p>

                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-royal to-teal text-white font-bold text-lg">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-navy">{t.name}</div>
                        <div className="text-sm text-text-muted">
                          {t.role}
                          {t.company && `, ${t.company}`}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </motion.div>
          </AnimatePresence>

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                onClick={() => setCurrent((p) => (p - 1 + totalPages) % totalPages)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-secondary hover:bg-royal hover:text-white hover:border-royal transition-all"
              >
                <HiChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2.5 rounded-full transition-all ${
                      i === current ? "w-8 bg-royal" : "w-2.5 bg-border"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => setCurrent((p) => (p + 1) % totalPages)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text-secondary hover:bg-royal hover:text-white hover:border-royal transition-all"
              >
                <HiChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
