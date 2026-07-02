"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { HiArrowRight, HiClock } from "react-icons/hi";

interface PostData {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  coverImage?: string | null;
  publishedAt?: string | null;
}

interface BlogProps {
  posts: PostData[];
}

const defaultPosts: PostData[] = [
  {
    id: 1,
    title: "How AI Automation Is Revolutionizing Small Businesses in 2025",
    slug: "ai-automation-small-businesses",
    excerpt: "Discover how small businesses are leveraging AI to automate repetitive tasks, reduce costs, and scale operations faster than ever before.",
    category: "AI Automation",
    coverImage: "/blog/ai-automation.jpg",
    publishedAt: "2025-06-15",
  },
  {
    id: 2,
    title: "The Complete Guide to Building a High-Converting E-commerce Website",
    slug: "ecommerce-website-guide",
    excerpt: "Learn the essential elements that make an e-commerce website convert visitors into paying customers, from UX design to checkout optimization.",
    category: "Web Development",
    coverImage: "/blog/ecommerce-guide.jpg",
    publishedAt: "2025-06-10",
  },
  {
    id: 3,
    title: "Why Every Business Needs a WhatsApp Chatbot in 2025",
    slug: "whatsapp-chatbot-business",
    excerpt: "WhatsApp has 2 billion users. Learn how a custom chatbot can transform your customer service and generate leads on autopilot.",
    category: "Chatbots",
    coverImage: "/blog/whatsapp-bot.jpg",
    publishedAt: "2025-06-05",
  },
];

export default function Blog({ posts }: BlogProps) {
  const data = posts.length > 0 ? posts : defaultPosts;

  return (
    <section id="blog" className="relative py-24 lg:py-32 bg-surface-dark overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Blog"
          title="Insights & Resources"
          subtitle="Stay updated with the latest trends in AI, web development, and digital transformation."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {data.slice(0, 3).map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-2xl bg-white border border-border shadow-sm transition-all duration-500 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] bg-gradient-to-br from-royal/10 via-teal/10 to-navy/10 overflow-hidden">
                {post.coverImage && (
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                )}
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-royal px-3 py-1 text-xs font-semibold text-white">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                {post.publishedAt && (
                  <div className="mb-3 flex items-center gap-1.5 text-xs text-text-muted">
                    <HiClock className="h-3.5 w-3.5" />
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                )}

                <h3 className="mb-3 text-lg font-bold text-navy group-hover:text-royal transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="mb-4 text-sm leading-relaxed text-text-secondary line-clamp-3">
                  {post.excerpt}
                </p>

                <a
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal group-hover:gap-2.5 transition-all"
                >
                  Read More
                  <HiArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <motion.a
            href="/blog"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-full border-2 border-royal px-8 py-3 font-semibold text-royal hover:bg-royal hover:text-white transition-all duration-300"
          >
            View All Articles
            <HiArrowRight />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
