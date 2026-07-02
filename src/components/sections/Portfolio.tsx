"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import Image from "next/image";
import { HiExternalLink, HiEye } from "react-icons/hi";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  liveUrl?: string | null;
  techStack: string;
}

interface PortfolioProps {
  items: PortfolioItem[];
}

const defaultItems: PortfolioItem[] = [
  { id: 1, title: "Restaurant Website", category: "Website", description: "Modern restaurant website with online reservation, menu management, and delivery integration.", image: "/portfolio/restaurant.jpg", liveUrl: "#", techStack: JSON.stringify(["Next.js", "Tailwind", "Node.js"]) },
  { id: 2, title: "Dentist Website", category: "Website", description: "Professional dental clinic website with appointment booking and patient portal.", image: "/portfolio/dentist.jpg", liveUrl: "#", techStack: JSON.stringify(["React", "Express", "MongoDB"]) },
  { id: 3, title: "Hospital Website", category: "Website", description: "Comprehensive hospital management website with doctor profiles and department listings.", image: "/portfolio/hospital.jpg", liveUrl: "#", techStack: JSON.stringify(["Next.js", "PostgreSQL", "Prisma"]) },
  { id: 4, title: "Gym Website", category: "Website", description: "Dynamic gym website with membership plans, class schedules, and trainer profiles.", image: "/portfolio/gym.jpg", liveUrl: "#", techStack: JSON.stringify(["React", "Tailwind", "Firebase"]) },
  { id: 5, title: "School Website", category: "Website", description: "Educational institution website with student portal, events, and admission system.", image: "/portfolio/school.jpg", liveUrl: "#", techStack: JSON.stringify(["Next.js", "MySQL", "Prisma"]) },
  { id: 6, title: "Real Estate Website", category: "Website", description: "Property listing platform with advanced search, virtual tours, and agent management.", image: "/portfolio/realestate.jpg", liveUrl: "#", techStack: JSON.stringify(["Next.js", "Mapbox", "PostgreSQL"]) },
  { id: 7, title: "Law Firm Website", category: "Website", description: "Professional law firm website with case management and consultation booking.", image: "/portfolio/lawfirm.jpg", liveUrl: "#", techStack: JSON.stringify(["React", "Node.js", "MongoDB"]) },
  { id: 8, title: "Travel Agency", category: "Website", description: "Travel booking platform with package tours, flight search, and itinerary builder.", image: "/portfolio/travel.jpg", liveUrl: "#", techStack: JSON.stringify(["Next.js", "Stripe", "PostgreSQL"]) },
  { id: 9, title: "Hotel Website", category: "Website", description: "Luxury hotel website with room booking, amenity showcase, and review system.", image: "/portfolio/hotel.jpg", liveUrl: "#", techStack: JSON.stringify(["React", "Express", "MySQL"]) },
  { id: 10, title: "Car Rental", category: "Website", description: "Vehicle rental platform with fleet management, pricing calculator, and GPS integration.", image: "/portfolio/carrental.jpg", liveUrl: "#", techStack: JSON.stringify(["Next.js", "Tailwind", "Prisma"]) },
  { id: 11, title: "Beauty Salon", category: "Website", description: "Elegant salon website with service catalog, appointment booking, and stylist profiles.", image: "/portfolio/salon.jpg", liveUrl: "#", techStack: JSON.stringify(["React", "Firebase", "Tailwind"]) },
  { id: 12, title: "Spa Website", category: "Website", description: "Premium spa website with treatment menu, package deals, and wellness blog.", image: "/portfolio/spa.jpg", liveUrl: "#", techStack: JSON.stringify(["Next.js", "Strapi", "PostgreSQL"]) },
  { id: 13, title: "Ecommerce Fashion", category: "E-commerce", description: "Fashion e-commerce store with product catalog, cart, wishlist, and payment integration.", image: "/portfolio/fashion.jpg", liveUrl: "#", techStack: JSON.stringify(["Next.js", "Stripe", "MongoDB"]) },
  { id: 14, title: "Electronics Store", category: "E-commerce", description: "Electronics marketplace with product comparison, reviews, and order tracking.", image: "/portfolio/electronics.jpg", liveUrl: "#", techStack: JSON.stringify(["React", "Node.js", "PostgreSQL"]) },
  { id: 15, title: "AI Chatbot Landing Page", category: "AI/SaaS", description: "Conversion-optimized landing page for AI chatbot SaaS product with live demo.", image: "/portfolio/ai-chatbot.jpg", liveUrl: "#", techStack: JSON.stringify(["Next.js", "Framer Motion", "Tailwind"]) },
  { id: 16, title: "AI Resume Builder", category: "AI/SaaS", description: "AI-powered resume builder with templates, ATS scoring, and PDF export.", image: "/portfolio/ai-resume.jpg", liveUrl: "#", techStack: JSON.stringify(["React", "OpenAI", "Node.js"]) },
  { id: 17, title: "AI Blog Generator", category: "AI/SaaS", description: "Automated blog content generator with SEO optimization and multi-language support.", image: "/portfolio/ai-blog.jpg", liveUrl: "#", techStack: JSON.stringify(["Next.js", "GPT-4", "PostgreSQL"]) },
  { id: 18, title: "AI Email Writer", category: "AI/SaaS", description: "Smart email composition tool with tone detection, templates, and CRM integration.", image: "/portfolio/ai-email.jpg", liveUrl: "#", techStack: JSON.stringify(["React", "Claude API", "Tailwind"]) },
  { id: 19, title: "AI CRM Dashboard", category: "Dashboard", description: "Intelligent CRM dashboard with AI-powered lead scoring and sales forecasting.", image: "/portfolio/ai-crm.jpg", liveUrl: "#", techStack: JSON.stringify(["Next.js", "Chart.js", "Prisma"]) },
  { id: 20, title: "AI Marketing Dashboard", category: "Dashboard", description: "Marketing analytics dashboard with AI insights, campaign tracking, and ROI analysis.", image: "/portfolio/ai-marketing.jpg", liveUrl: "#", techStack: JSON.stringify(["React", "D3.js", "Python"]) },
];

const categories = ["All", "Website", "E-commerce", "AI/SaaS", "Dashboard"];

export default function Portfolio({ items }: PortfolioProps) {
  const data = items.length > 0 ? items : defaultItems;
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeCategory === "All"
      ? data
      : data.filter((item) => item.category === activeCategory);

  const displayed = showAll ? filtered : filtered.slice(0, 8);

  return (
    <section id="portfolio" className="relative py-24 lg:py-32 bg-surface-dark overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Portfolio"
          title="Projects That Speak Results"
          subtitle="Explore our collection of 200+ successful projects delivered across industries worldwide."
        />

        {/* Filter Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setShowAll(false);
              }}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-royal text-white shadow-lg shadow-royal/25"
                  : "bg-white text-text-secondary hover:bg-surface-darker hover:text-navy border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {displayed.map((item) => {
              const tech: string[] = (() => {
                try {
                  return JSON.parse(item.techStack);
                } catch {
                  return [];
                }
              })();

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-border shadow-sm"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-navy/10 to-royal/10">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-navy/80 opacity-0 transition-all duration-500 group-hover:opacity-100 flex items-center justify-center gap-3">
                      <motion.a
                        href={item.liveUrl || "#"}
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1.1 }}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-royal text-white"
                      >
                        <HiExternalLink size={18} />
                      </motion.a>
                      <motion.a
                        href="#"
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1.1 }}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy"
                      >
                        <HiEye size={18} />
                      </motion.a>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <span className="mb-2 inline-block rounded-full bg-royal/10 px-3 py-1 text-xs font-semibold text-royal">
                      {item.category}
                    </span>
                    <h3 className="mb-1.5 text-base font-bold text-navy group-hover:text-royal transition-colors">
                      {item.title}
                    </h3>
                    <p className="mb-3 text-sm text-text-secondary line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {tech.map((t, j) => (
                        <span
                          key={j}
                          className="rounded-md bg-surface-darker px-2 py-0.5 text-xs font-medium text-text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length > 8 && !showAll && (
          <div className="mt-12 text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAll(true)}
              className="rounded-full border-2 border-royal px-8 py-3 font-semibold text-royal hover:bg-royal hover:text-white transition-all duration-300"
            >
              View All Projects
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
