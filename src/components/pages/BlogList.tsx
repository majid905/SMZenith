"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiClock, HiUser } from "react-icons/hi";

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  coverImage?: string | null;
  publishedAt?: Date | string | null;
  author?: { name: string } | null;
}

interface BlogListProps {
  posts: Post[];
}

const defaultPosts: Post[] = [
  {
    id: 1,
    title: "How AI Automation Is Revolutionizing Small Businesses in 2025",
    slug: "ai-automation-small-businesses",
    excerpt: "Discover how small businesses are leveraging AI to automate repetitive tasks, reduce costs, and scale operations faster than ever before.",
    category: "AI Automation",
    coverImage: "/blog/ai-automation.jpg",
    publishedAt: "2025-06-15",
    author: { name: "SMZenith Team" },
  },
  {
    id: 2,
    title: "The Complete Guide to Building a High-Converting E-commerce Website",
    slug: "ecommerce-website-guide",
    excerpt: "Learn the essential elements that make an e-commerce website convert visitors into paying customers.",
    category: "Web Development",
    coverImage: "/blog/ecommerce-guide.jpg",
    publishedAt: "2025-06-10",
    author: { name: "SMZenith Team" },
  },
  {
    id: 3,
    title: "Why Every Business Needs a WhatsApp Chatbot in 2025",
    slug: "whatsapp-chatbot-business",
    excerpt: "WhatsApp has 2 billion users. Learn how a custom chatbot can transform your customer service.",
    category: "Chatbots",
    coverImage: "/blog/whatsapp-bot.jpg",
    publishedAt: "2025-06-05",
    author: { name: "SMZenith Team" },
  },
  {
    id: 4,
    title: "10 SEO Strategies That Actually Work in 2025",
    slug: "seo-strategies-2025",
    excerpt: "Forget outdated tactics. Here are 10 proven SEO strategies that drive real organic traffic and improve rankings.",
    category: "SEO",
    coverImage: "/blog/seo-tips.jpg",
    publishedAt: "2025-05-28",
    author: { name: "SMZenith Team" },
  },
  {
    id: 5,
    title: "Modern Web Development: Trends and Technologies to Watch",
    slug: "web-development-trends",
    excerpt: "From server components to edge computing — explore the technologies shaping the future of web development.",
    category: "Web Development",
    coverImage: "/blog/web-dev.jpg",
    publishedAt: "2025-05-20",
    author: { name: "SMZenith Team" },
  },
  {
    id: 6,
    title: "The Future of AI: What Business Owners Need to Know",
    slug: "future-of-ai-business",
    excerpt: "AI is no longer a buzzword. Here's what every business owner needs to understand about AI in 2025 and beyond.",
    category: "AI Automation",
    coverImage: "/blog/ai-future.jpg",
    publishedAt: "2025-05-15",
    author: { name: "SMZenith Team" },
  },
];

const categories = ["All", "AI Automation", "Web Development", "Chatbots", "SEO"];

export default function BlogList({ posts }: BlogListProps) {
  const data = posts.length > 0 ? posts : defaultPosts;
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? data
      : data.filter((p) => p.category === activeCategory);

  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-navy text-center">
        <div className="mx-auto max-w-4xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="mb-4 inline-block rounded-full bg-royal/20 px-4 py-1.5 text-sm font-semibold text-royal-light">
              Blog
            </span>
            <h1 className="text-4xl font-bold text-white sm:text-5xl mb-4">
              Insights & Resources
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Stay updated with the latest trends in AI, web development, and digital transformation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-16 bg-surface-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-royal text-white shadow-lg shadow-royal/25"
                    : "bg-white text-text-secondary hover:bg-surface-darker border border-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-2xl bg-white border border-border shadow-sm transition-all hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-royal/10 to-teal/10">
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
                  <div className="mb-3 flex items-center gap-4 text-xs text-text-muted">
                    {post.publishedAt && (
                      <span className="flex items-center gap-1">
                        <HiClock className="h-3.5 w-3.5" />
                        {new Date(post.publishedAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    )}
                    {post.author && (
                      <span className="flex items-center gap-1">
                        <HiUser className="h-3.5 w-3.5" />
                        {post.author.name}
                      </span>
                    )}
                  </div>

                  <h2 className="mb-3 text-lg font-bold text-navy group-hover:text-royal transition-colors line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="mb-4 text-sm leading-relaxed text-text-secondary line-clamp-3">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal group-hover:gap-2.5 transition-all"
                  >
                    Read More
                    <HiArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center text-text-muted">
              No articles found in this category.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
