"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiArrowRight, HiPlay } from "react-icons/hi";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description?: string;
  mediaType: string;
  mediaUrl: string;
  buttonText?: string;
  buttonLink?: string;
}

interface HeroProps {
  slides: HeroSlide[];
}

const defaultSlides: HeroSlide[] = [
  {
    id: 1,
    title: "Build Smarter.\nAutomate Faster.",
    subtitle: "AI-Powered Digital Solutions",
    description:
      "We engineer intelligent automation systems that transform how businesses operate. From AI chatbots to full-stack web platforms.",
    mediaType: "image",
    mediaUrl: "/hero/hero-1.jpg",
    buttonText: "Start Your Project",
    buttonLink: "#contact",
  },
  {
    id: 2,
    title: "Scale With\nIntelligent AI",
    subtitle: "Next-Gen Automation Agency",
    description:
      "Leverage cutting-edge AI to automate workflows, reduce costs by 60%, and accelerate growth with custom solutions.",
    mediaType: "image",
    mediaUrl: "/hero/hero-2.jpg",
    buttonText: "Explore Solutions",
    buttonLink: "#services",
  },
  {
    id: 3,
    title: "Your Vision.\nOur Code.",
    subtitle: "Premium Web & App Development",
    description:
      "Pixel-perfect websites, powerful dashboards, and scalable applications — engineered for performance.",
    mediaType: "video",
    mediaUrl: "/hero/hero-3.mp4",
    buttonText: "View Portfolio",
    buttonLink: "#portfolio",
  },
];

export default function Hero({ slides }: HeroProps) {
  const data = slides.length > 0 ? slides : defaultSlides;
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % data.length);
  }, [data.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + data.length) % data.length);
  }, [data.length]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = data[current];

  const slideVariants = {
    enter: (d: number) => ({
      x: d > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (d: number) => ({
      x: d > 0 ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  return (
    <section id="home" className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Background Slides */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0"
        >
          {slide.mediaType === "video" ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover"
            >
              <source src={slide.mediaUrl} type="video/mp4" />
            </video>
          ) : (
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.mediaUrl})` }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />
        </motion.div>
      </AnimatePresence>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(37,99,235,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating Orbs */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 h-72 w-72 rounded-full bg-royal/20 blur-[100px]"
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-1/3 h-96 w-96 rounded-full bg-teal/15 blur-[120px]"
      />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.6 }}
              >
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-6 inline-flex items-center gap-2 rounded-full border border-royal/30 bg-royal/10 px-4 py-2 backdrop-blur-sm"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
                  </span>
                  <span className="text-sm font-medium text-gray-300">
                    {slide.subtitle}
                  </span>
                </motion.div>

                <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl whitespace-pre-line">
                  {slide.title}
                </h1>

                {slide.description && (
                  <p className="mb-10 max-w-xl text-lg leading-relaxed text-gray-300 sm:text-xl">
                    {slide.description}
                  </p>
                )}

                <div className="flex flex-wrap gap-4">
                  <motion.a
                    href={slide.buttonLink || "#contact"}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group inline-flex items-center gap-2 rounded-full bg-royal px-8 py-4 text-base font-semibold text-white shadow-xl shadow-royal/30 transition-all hover:bg-royal-dark hover:shadow-royal/50"
                  >
                    {slide.buttonText || "Get Started"}
                    <HiArrowRight className="transition-transform group-hover:translate-x-1" />
                  </motion.a>

                  <motion.a
                    href="#portfolio"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
                  >
                    <HiPlay className="text-teal" />
                    Watch Demo
                  </motion.a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Slide Navigation */}
      <div className="absolute bottom-12 left-0 right-0 z-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {data.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className="group relative h-1.5 overflow-hidden rounded-full transition-all duration-500"
                  style={{ width: i === current ? 48 : 24 }}
                >
                  <div className="absolute inset-0 bg-white/20" />
                  {i === current && (
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 6, ease: "linear" }}
                      className="absolute inset-0 bg-white rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={prev}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white backdrop-blur-sm transition-all hover:bg-white/10"
              >
                <HiChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white backdrop-blur-sm transition-all hover:bg-white/10"
              >
                <HiChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-0 left-0 right-0 z-20 hidden lg:block"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 grid grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
            {[
              { value: "200+", label: "Projects Completed" },
              { value: "50+", label: "Happy Clients" },
              { value: "99%", label: "Client Satisfaction" },
              { value: "24/7", label: "Support Available" },
            ].map((stat, i) => (
              <div
                key={i}
                className="px-8 py-5 text-center border-r border-white/10 last:border-r-0"
              >
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="mt-1 text-xs text-gray-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
