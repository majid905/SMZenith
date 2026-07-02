"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { HiArrowLeft, HiClock, HiUser, HiTag } from "react-icons/hi";

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage?: string | null;
  publishedAt?: Date | string | null;
  author?: { name: string } | null;
  tags?: string | null;
  views: number;
}

interface RelatedPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  coverImage?: string | null;
  publishedAt?: Date | string | null;
}

interface BlogDetailProps {
  post: Post;
  relatedPosts: RelatedPost[];
}

export default function BlogDetail({ post, relatedPosts }: BlogDetailProps) {
  const tags: string[] = (() => {
    try {
      return post.tags ? JSON.parse(post.tags) : [];
    } catch {
      return [];
    }
  })();

  return (
    <main>
      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-navy overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 right-1/4 h-72 w-72 rounded-full bg-royal/20 blur-[100px]"
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link
              href="/blog"
              className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <HiArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>

            <span className="mb-4 inline-block rounded-full bg-royal/20 px-3 py-1 text-xs font-semibold text-royal-light">
              {post.category}
            </span>

            <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
              {post.author && (
                <span className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-royal to-teal text-xs font-bold text-white">
                    {post.author.name.charAt(0)}
                  </div>
                  {post.author.name}
                </span>
              )}
              {post.publishedAt && (
                <span className="flex items-center gap-1.5">
                  <HiClock className="h-4 w-4" />
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cover Image */}
      {post.coverImage && (
        <div className="relative -mt-2 z-10">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="relative aspect-[2/1] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 1280px) 100vw, 1200px"
                priority
              />
            </motion.div>
          </div>
        </div>
      )}

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="prose prose-lg max-w-none prose-headings:text-navy prose-p:text-text-secondary prose-a:text-royal prose-strong:text-navy prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          {tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex flex-wrap items-center gap-2">
                <HiTag className="h-4 w-4 text-text-muted" />
                {tags.map((tag, i) => (
                  <span
                    key={i}
                    className="rounded-full bg-surface-dark px-3 py-1 text-sm font-medium text-text-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Share / CTA */}
          <div className="mt-12 rounded-2xl bg-navy p-8 text-center">
            <h3 className="text-xl font-bold text-white mb-2">
              Need Help With Your Project?
            </h3>
            <p className="text-gray-400 mb-6">
              Let&apos;s discuss how we can help you build something amazing.
            </p>
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex rounded-full bg-royal px-8 py-3 font-semibold text-white shadow-lg shadow-royal/30"
            >
              Get in Touch
            </motion.a>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-surface-dark">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-navy mb-10 text-center">
              Related Articles
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.id}
                  href={`/blog/${rp.slug}`}
                  className="group overflow-hidden rounded-2xl bg-white border border-border shadow-sm transition-all hover:shadow-xl hover:-translate-y-2"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-royal/10 to-teal/10">
                    {rp.coverImage && (
                      <Image
                        src={rp.coverImage}
                        alt={rp.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="33vw"
                      />
                    )}
                  </div>
                  <div className="p-5">
                    <span className="mb-2 inline-block rounded-full bg-royal/10 px-3 py-0.5 text-xs font-semibold text-royal">
                      {rp.category}
                    </span>
                    <h3 className="text-base font-bold text-navy group-hover:text-royal transition-colors line-clamp-2">
                      {rp.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
