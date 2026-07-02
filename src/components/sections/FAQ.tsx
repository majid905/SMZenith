"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { HiPlus, HiMinus } from "react-icons/hi";

interface FAQData {
  id: number;
  question: string;
  answer: string;
}

interface FAQProps {
  faqs: FAQData[];
}

const defaultFAQs: FAQData[] = [
  {
    id: 1,
    question: "How long does it take to build a website?",
    answer: "Depending on complexity, a standard website takes 2-4 weeks. Complex web applications or e-commerce platforms may take 4-8 weeks. We provide a detailed timeline during the discovery phase.",
  },
  {
    id: 2,
    question: "What technologies do you use?",
    answer: "We use modern, industry-leading technologies including Next.js, React, Node.js, Python, MySQL, PostgreSQL, and cloud platforms like AWS and Vercel. We choose the best stack based on your project requirements.",
  },
  {
    id: 3,
    question: "Do you offer ongoing maintenance and support?",
    answer: "Yes! Every project includes free support (duration depends on your plan). We also offer monthly maintenance packages that include updates, security patches, performance monitoring, and priority bug fixes.",
  },
  {
    id: 4,
    question: "Can you integrate AI into my existing website?",
    answer: "Absolutely. We can integrate AI chatbots, automation workflows, recommendation engines, and more into your existing infrastructure without rebuilding from scratch.",
  },
  {
    id: 5,
    question: "What is your payment structure?",
    answer: "We typically work with 50% upfront and 50% on completion. For larger projects, we offer milestone-based payments. We accept bank transfers, credit cards, and PayPal.",
  },
  {
    id: 6,
    question: "Do you provide SEO services?",
    answer: "Yes, all our websites come with basic SEO setup. We also offer comprehensive SEO packages including keyword research, on-page optimization, technical SEO, link building, and monthly performance reports.",
  },
  {
    id: 7,
    question: "Can you redesign my existing website?",
    answer: "Yes, we specialize in website redesigns. We analyze your current site, identify improvement areas, and create a modern, high-converting design while preserving your SEO rankings.",
  },
  {
    id: 8,
    question: "Do you sign NDAs?",
    answer: "Yes, we sign NDAs for all client projects. Your intellectual property, business data, and project details are kept strictly confidential.",
  },
];

function FAQItem({ faq, isOpen, onToggle }: { faq: FAQData; isOpen: boolean; onToggle: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`rounded-2xl border transition-all duration-300 ${
        isOpen ? "border-royal/20 bg-royal/5 shadow-md" : "border-border bg-white hover:border-royal/10"
      }`}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 p-6 text-left"
      >
        <span className={`text-base font-semibold transition-colors ${isOpen ? "text-royal" : "text-navy"}`}>
          {faq.question}
        </span>
        <span className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-all ${
          isOpen ? "bg-royal text-white rotate-180" : "bg-surface-darker text-text-secondary"
        }`}>
          {isOpen ? <HiMinus size={16} /> : <HiPlus size={16} />}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-sm leading-relaxed text-text-secondary">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ({ faqs }: FAQProps) {
  const data = faqs.length > 0 ? faqs : defaultFAQs;
  const [openId, setOpenId] = useState<number | null>(data[0]?.id ?? null);

  return (
    <section id="faq" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="FAQ"
          title="Frequently Asked Questions"
          subtitle="Got questions? We have answers. If you can't find what you're looking for, reach out to us."
        />

        <div className="space-y-3">
          {data.map((faq) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openId === faq.id}
              onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
