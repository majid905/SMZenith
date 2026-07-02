"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { HiCheck, HiStar } from "react-icons/hi";

interface PricingData {
  id: number;
  name: string;
  price: number | string;
  period: string;
  description: string;
  features: string;
  isPopular: boolean;
  buttonText: string;
}

interface PricingProps {
  plans: PricingData[];
}

const defaultPlans: PricingData[] = [
  {
    id: 1,
    name: "Starter",
    price: 499,
    period: "project",
    description: "Perfect for small businesses getting started with digital presence.",
    features: JSON.stringify([
      "5-Page Responsive Website",
      "Mobile Optimized",
      "Basic SEO Setup",
      "Contact Form",
      "1 Month Free Support",
      "SSL Certificate",
      "Social Media Integration",
    ]),
    isPopular: false,
    buttonText: "Get Started",
  },
  {
    id: 2,
    name: "Business",
    price: 1499,
    period: "project",
    description: "Ideal for growing businesses that need advanced features and automation.",
    features: JSON.stringify([
      "15-Page Custom Website",
      "AI Chatbot Integration",
      "Advanced SEO & Analytics",
      "CMS / Admin Dashboard",
      "Payment Integration",
      "3 Months Free Support",
      "Email Automation Setup",
      "WhatsApp Integration",
      "Performance Optimization",
    ]),
    isPopular: true,
    buttonText: "Start Building",
  },
  {
    id: 3,
    name: "Enterprise",
    price: 4999,
    period: "project",
    description: "Full-scale digital transformation with custom AI solutions and dedicated team.",
    features: JSON.stringify([
      "Unlimited Pages & Features",
      "Custom AI Automation",
      "Full-Stack Web Application",
      "CRM & ERP Integration",
      "Dedicated Project Manager",
      "12 Months Free Support",
      "Priority Bug Fixes",
      "Custom API Development",
      "Advanced Security Audit",
      "Performance & Load Testing",
    ]),
    isPopular: false,
    buttonText: "Contact Sales",
  },
];

export default function Pricing({ plans }: PricingProps) {
  const data = plans.length > 0 ? plans : defaultPlans;

  return (
    <section id="pricing" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-royal/5 rounded-full blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Pricing"
          title="Transparent Pricing"
          subtitle="No hidden fees. Choose the plan that fits your business and scale as you grow."
        />

        <div className="grid gap-8 lg:grid-cols-3 max-w-5xl mx-auto">
          {data.map((plan, i) => {
            const features: string[] = (() => {
              try {
                return JSON.parse(plan.features as string);
              } catch {
                return [];
              }
            })();

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className={`relative rounded-3xl p-8 transition-all duration-500 ${
                  plan.isPopular
                    ? "bg-navy text-white shadow-2xl shadow-navy/30 scale-105 border-2 border-royal"
                    : "bg-white border border-border hover:border-royal/20 hover:shadow-xl"
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-royal to-teal px-4 py-1.5 text-xs font-bold text-white shadow-lg">
                      <HiStar className="h-3.5 w-3.5" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3
                    className={`text-lg font-bold ${
                      plan.isPopular ? "text-gray-300" : "text-text-secondary"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-sm font-medium">$</span>
                    <span className={`text-5xl font-bold tracking-tight ${plan.isPopular ? "text-white" : "text-navy"}`}>
                      {typeof plan.price === "number" ? plan.price.toLocaleString() : plan.price}
                    </span>
                    <span className={`text-sm ${plan.isPopular ? "text-gray-400" : "text-text-muted"}`}>
                      /{plan.period}
                    </span>
                  </div>
                  <p className={`mt-3 text-sm ${plan.isPopular ? "text-gray-400" : "text-text-secondary"}`}>
                    {plan.description}
                  </p>
                </div>

                <div className="mb-8 space-y-3">
                  {features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <HiCheck
                        className={`mt-0.5 h-5 w-5 flex-shrink-0 ${
                          plan.isPopular ? "text-teal" : "text-royal"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.isPopular ? "text-gray-300" : "text-text-secondary"
                        }`}
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`block w-full rounded-full py-3.5 text-center font-semibold transition-all ${
                    plan.isPopular
                      ? "bg-royal text-white hover:bg-royal-light shadow-lg shadow-royal/30"
                      : "bg-navy text-white hover:bg-navy-light"
                  }`}
                >
                  {plan.buttonText}
                </motion.a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
