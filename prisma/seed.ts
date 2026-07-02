import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@smzenith.com" },
    update: {},
    create: {
      name: "SMZenith Admin",
      email: "admin@smzenith.com",
      password: hashedPassword,
      role: "admin",
    },
  });

  // Hero Slides
  const heroSlides = [
    {
      title: "Build Smarter.\nAutomate Faster.",
      subtitle: "AI-Powered Digital Solutions",
      description: "We engineer intelligent automation systems that transform how businesses operate. From AI chatbots to full-stack web platforms.",
      mediaType: "image",
      mediaUrl: "/hero/hero-1.jpg",
      buttonText: "Start Your Project",
      buttonLink: "#contact",
      sortOrder: 1,
    },
    {
      title: "Scale With\nIntelligent AI",
      subtitle: "Next-Gen Automation Agency",
      description: "Leverage cutting-edge AI to automate workflows, reduce costs by 60%, and accelerate growth with custom solutions.",
      mediaType: "image",
      mediaUrl: "/hero/hero-2.jpg",
      buttonText: "Explore Solutions",
      buttonLink: "#services",
      sortOrder: 2,
    },
    {
      title: "Your Vision.\nOur Code.",
      subtitle: "Premium Web & App Development",
      description: "Pixel-perfect websites, powerful dashboards, and scalable applications — engineered for performance.",
      mediaType: "image",
      mediaUrl: "/hero/hero-3.jpg",
      buttonText: "View Portfolio",
      buttonLink: "#portfolio",
      sortOrder: 3,
    },
  ];

  for (const slide of heroSlides) {
    await prisma.heroSlide.create({ data: slide });
  }

  // Services
  const services = [
    { title: "AI Automation", slug: "ai-automation", description: "Streamline your business operations with intelligent AI workflows that reduce manual tasks by 80%.", icon: "automation", features: JSON.stringify(["Workflow Automation", "AI Agents", "Process Optimization", "Data Pipeline"]), sortOrder: 1 },
    { title: "AI Chatbot Development", slug: "ai-chatbot", description: "Deploy intelligent chatbots that handle customer queries 24/7 with human-like conversation abilities.", icon: "chatbot", features: JSON.stringify(["NLP Integration", "Multi-platform", "Analytics Dashboard", "Custom Training"]), sortOrder: 2 },
    { title: "Website Development", slug: "website-development", description: "Stunning, high-performance websites built with modern frameworks that convert visitors into customers.", icon: "web", features: JSON.stringify(["Responsive Design", "SEO Optimized", "Fast Loading", "CMS Integration"]), sortOrder: 3 },
    { title: "Web Application Development", slug: "web-app", description: "Scalable web applications with robust backends, real-time features, and seamless user experiences.", icon: "webapp", features: JSON.stringify(["Full-Stack Dev", "API Integration", "Real-time Features", "Cloud Deployment"]), sortOrder: 4 },
    { title: "E-commerce Development", slug: "ecommerce", description: "Feature-rich online stores with payment integration, inventory management, and conversion optimization.", icon: "ecommerce", features: JSON.stringify(["Payment Gateway", "Inventory System", "Multi-vendor", "Analytics"]), sortOrder: 5 },
    { title: "CRM Dashboard", slug: "crm-dashboard", description: "Custom CRM solutions that centralize customer data, automate sales pipelines, and boost team productivity.", icon: "crm", features: JSON.stringify(["Lead Management", "Sales Pipeline", "Reporting", "Team Collaboration"]), sortOrder: 6 },
    { title: "Booking System", slug: "booking-system", description: "Intelligent booking and reservation systems with calendar management and automated reminders.", icon: "booking", features: JSON.stringify(["Calendar Sync", "Auto Reminders", "Payment Integration", "Multi-Location"]), sortOrder: 7 },
    { title: "WhatsApp Automation", slug: "whatsapp-automation", description: "Automate customer communication on WhatsApp with chatbots, broadcasts, and CRM integration.", icon: "whatsapp", features: JSON.stringify(["Auto Replies", "Broadcast", "CRM Sync", "Template Messages"]), sortOrder: 8 },
    { title: "Telegram Bot Development", slug: "telegram-bot", description: "Custom Telegram bots for community management, notifications, and business automation.", icon: "telegram", features: JSON.stringify(["Custom Commands", "Group Management", "Notifications", "API Integration"]), sortOrder: 9 },
    { title: "Email Automation", slug: "email-automation", description: "Automated email sequences that nurture leads, onboard users, and drive engagement at scale.", icon: "email", features: JSON.stringify(["Drip Campaigns", "Segmentation", "A/B Testing", "Analytics"]), sortOrder: 10 },
    { title: "SEO Optimization", slug: "seo-optimization", description: "Data-driven SEO strategies that boost organic traffic, improve rankings, and drive qualified leads.", icon: "seo", features: JSON.stringify(["Technical SEO", "Content Strategy", "Link Building", "Analytics"]), sortOrder: 11 },
    { title: "Website Maintenance", slug: "website-maintenance", description: "Ongoing website support including updates, security patches, performance optimization, and monitoring.", icon: "maintenance", features: JSON.stringify(["Security Updates", "Performance", "Backups", "24/7 Monitoring"]), sortOrder: 12 },
  ];

  for (const service of services) {
    await prisma.service.create({ data: service });
  }

  // Portfolio
  const portfolioItems = [
    { title: "Restaurant Website", slug: "restaurant-website", category: "Website", description: "Modern restaurant website with online reservation, menu management, and delivery integration.", image: "/portfolio/restaurant.jpg", techStack: JSON.stringify(["Next.js", "Tailwind", "Node.js"]), sortOrder: 1 },
    { title: "Dentist Website", slug: "dentist-website", category: "Website", description: "Professional dental clinic website with appointment booking and patient portal.", image: "/portfolio/dentist.jpg", techStack: JSON.stringify(["React", "Express", "MongoDB"]), sortOrder: 2 },
    { title: "Hospital Website", slug: "hospital-website", category: "Website", description: "Comprehensive hospital management website with doctor profiles and department listings.", image: "/portfolio/hospital.jpg", techStack: JSON.stringify(["Next.js", "PostgreSQL", "Prisma"]), sortOrder: 3 },
    { title: "Gym Website", slug: "gym-website", category: "Website", description: "Dynamic gym website with membership plans, class schedules, and trainer profiles.", image: "/portfolio/gym.jpg", techStack: JSON.stringify(["React", "Tailwind", "Firebase"]), sortOrder: 4 },
    { title: "School Website", slug: "school-website", category: "Website", description: "Educational institution website with student portal, events, and admission system.", image: "/portfolio/school.jpg", techStack: JSON.stringify(["Next.js", "MySQL", "Prisma"]), sortOrder: 5 },
    { title: "Real Estate Website", slug: "real-estate-website", category: "Website", description: "Property listing platform with advanced search, virtual tours, and agent management.", image: "/portfolio/realestate.jpg", techStack: JSON.stringify(["Next.js", "Mapbox", "PostgreSQL"]), sortOrder: 6 },
    { title: "Law Firm Website", slug: "law-firm-website", category: "Website", description: "Professional law firm website with case management and consultation booking.", image: "/portfolio/lawfirm.jpg", techStack: JSON.stringify(["React", "Node.js", "MongoDB"]), sortOrder: 7 },
    { title: "Travel Agency", slug: "travel-agency", category: "Website", description: "Travel booking platform with package tours, flight search, and itinerary builder.", image: "/portfolio/travel.jpg", techStack: JSON.stringify(["Next.js", "Stripe", "PostgreSQL"]), sortOrder: 8 },
    { title: "Hotel Website", slug: "hotel-website", category: "Website", description: "Luxury hotel website with room booking, amenity showcase, and review system.", image: "/portfolio/hotel.jpg", techStack: JSON.stringify(["React", "Express", "MySQL"]), sortOrder: 9 },
    { title: "Car Rental", slug: "car-rental", category: "Website", description: "Vehicle rental platform with fleet management, pricing calculator, and GPS integration.", image: "/portfolio/carrental.jpg", techStack: JSON.stringify(["Next.js", "Tailwind", "Prisma"]), sortOrder: 10 },
    { title: "Beauty Salon", slug: "beauty-salon", category: "Website", description: "Elegant salon website with service catalog, appointment booking, and stylist profiles.", image: "/portfolio/salon.jpg", techStack: JSON.stringify(["React", "Firebase", "Tailwind"]), sortOrder: 11 },
    { title: "Spa Website", slug: "spa-website", category: "Website", description: "Premium spa website with treatment menu, package deals, and wellness blog.", image: "/portfolio/spa.jpg", techStack: JSON.stringify(["Next.js", "Strapi", "PostgreSQL"]), sortOrder: 12 },
    { title: "Ecommerce Fashion", slug: "ecommerce-fashion", category: "E-commerce", description: "Fashion e-commerce store with product catalog, cart, wishlist, and payment integration.", image: "/portfolio/fashion.jpg", techStack: JSON.stringify(["Next.js", "Stripe", "MongoDB"]), sortOrder: 13 },
    { title: "Electronics Store", slug: "electronics-store", category: "E-commerce", description: "Electronics marketplace with product comparison, reviews, and order tracking.", image: "/portfolio/electronics.jpg", techStack: JSON.stringify(["React", "Node.js", "PostgreSQL"]), sortOrder: 14 },
    { title: "AI Chatbot Landing Page", slug: "ai-chatbot-landing", category: "AI/SaaS", description: "Conversion-optimized landing page for AI chatbot SaaS product with live demo.", image: "/portfolio/ai-chatbot.jpg", techStack: JSON.stringify(["Next.js", "Framer Motion", "Tailwind"]), sortOrder: 15 },
    { title: "AI Resume Builder", slug: "ai-resume-builder", category: "AI/SaaS", description: "AI-powered resume builder with templates, ATS scoring, and PDF export.", image: "/portfolio/ai-resume.jpg", techStack: JSON.stringify(["React", "OpenAI", "Node.js"]), sortOrder: 16 },
    { title: "AI Blog Generator", slug: "ai-blog-generator", category: "AI/SaaS", description: "Automated blog content generator with SEO optimization and multi-language support.", image: "/portfolio/ai-blog.jpg", techStack: JSON.stringify(["Next.js", "GPT-4", "PostgreSQL"]), sortOrder: 17 },
    { title: "AI Email Writer", slug: "ai-email-writer", category: "AI/SaaS", description: "Smart email composition tool with tone detection, templates, and CRM integration.", image: "/portfolio/ai-email.jpg", techStack: JSON.stringify(["React", "Claude API", "Tailwind"]), sortOrder: 18 },
    { title: "AI CRM Dashboard", slug: "ai-crm-dashboard", category: "Dashboard", description: "Intelligent CRM dashboard with AI-powered lead scoring and sales forecasting.", image: "/portfolio/ai-crm.jpg", techStack: JSON.stringify(["Next.js", "Chart.js", "Prisma"]), sortOrder: 19 },
    { title: "AI Marketing Dashboard", slug: "ai-marketing-dashboard", category: "Dashboard", description: "Marketing analytics dashboard with AI insights, campaign tracking, and ROI analysis.", image: "/portfolio/ai-marketing.jpg", techStack: JSON.stringify(["React", "D3.js", "Python"]), sortOrder: 20 },
  ];

  for (const item of portfolioItems) {
    await prisma.portfolio.create({ data: item });
  }

  // Pricing Plans
  const plans = [
    {
      name: "Starter",
      slug: "starter",
      price: 499,
      period: "project",
      description: "Perfect for small businesses getting started with digital presence.",
      features: JSON.stringify(["5-Page Responsive Website", "Mobile Optimized", "Basic SEO Setup", "Contact Form", "1 Month Free Support", "SSL Certificate", "Social Media Integration"]),
      isPopular: false,
      buttonText: "Get Started",
      sortOrder: 1,
    },
    {
      name: "Business",
      slug: "business",
      price: 1499,
      period: "project",
      description: "Ideal for growing businesses that need advanced features and automation.",
      features: JSON.stringify(["15-Page Custom Website", "AI Chatbot Integration", "Advanced SEO & Analytics", "CMS / Admin Dashboard", "Payment Integration", "3 Months Free Support", "Email Automation Setup", "WhatsApp Integration", "Performance Optimization"]),
      isPopular: true,
      buttonText: "Start Building",
      sortOrder: 2,
    },
    {
      name: "Enterprise",
      slug: "enterprise",
      price: 4999,
      period: "project",
      description: "Full-scale digital transformation with custom AI solutions and dedicated team.",
      features: JSON.stringify(["Unlimited Pages & Features", "Custom AI Automation", "Full-Stack Web Application", "CRM & ERP Integration", "Dedicated Project Manager", "12 Months Free Support", "Priority Bug Fixes", "Custom API Development", "Advanced Security Audit", "Performance & Load Testing"]),
      isPopular: false,
      buttonText: "Contact Sales",
      sortOrder: 3,
    },
  ];

  for (const plan of plans) {
    await prisma.pricingPlan.create({ data: plan });
  }

  // FAQs
  const faqs = [
    { question: "How long does it take to build a website?", answer: "Depending on complexity, a standard website takes 2-4 weeks. Complex web applications or e-commerce platforms may take 4-8 weeks. We provide a detailed timeline during the discovery phase.", sortOrder: 1 },
    { question: "What technologies do you use?", answer: "We use modern, industry-leading technologies including Next.js, React, Node.js, Python, MySQL, PostgreSQL, and cloud platforms like AWS and Vercel. We choose the best stack based on your project requirements.", sortOrder: 2 },
    { question: "Do you offer ongoing maintenance and support?", answer: "Yes! Every project includes free support (duration depends on your plan). We also offer monthly maintenance packages that include updates, security patches, performance monitoring, and priority bug fixes.", sortOrder: 3 },
    { question: "Can you integrate AI into my existing website?", answer: "Absolutely. We can integrate AI chatbots, automation workflows, recommendation engines, and more into your existing infrastructure without rebuilding from scratch.", sortOrder: 4 },
    { question: "What is your payment structure?", answer: "We typically work with 50% upfront and 50% on completion. For larger projects, we offer milestone-based payments. We accept bank transfers, credit cards, and PayPal.", sortOrder: 5 },
    { question: "Do you provide SEO services?", answer: "Yes, all our websites come with basic SEO setup. We also offer comprehensive SEO packages including keyword research, on-page optimization, technical SEO, link building, and monthly performance reports.", sortOrder: 6 },
    { question: "Can you redesign my existing website?", answer: "Yes, we specialize in website redesigns. We analyze your current site, identify improvement areas, and create a modern, high-converting design while preserving your SEO rankings.", sortOrder: 7 },
    { question: "Do you sign NDAs?", answer: "Yes, we sign NDAs for all client projects. Your intellectual property, business data, and project details are kept strictly confidential.", sortOrder: 8 },
  ];

  for (const faq of faqs) {
    await prisma.fAQ.create({ data: faq });
  }

  // Testimonials
  const testimonials = [
    { name: "Sarah Johnson", role: "CEO", company: "TechVentures", content: "SMZenith transformed our entire digital infrastructure. Their AI automation saved us 40 hours per week and increased our conversion rate by 300%. Absolutely world-class team.", rating: 5 },
    { name: "Michael Chen", role: "Founder", company: "DataFlow Inc", content: "The CRM dashboard they built is phenomenal. Our sales team productivity doubled within the first month. Professional, responsive, and incredibly talented developers.", rating: 5 },
    { name: "Emily Rodriguez", role: "Marketing Director", company: "GrowthLab", content: "Their SEO and automation expertise is unmatched. We went from page 10 to page 1 in 3 months. The WhatsApp bot alone generates 50+ qualified leads daily.", rating: 5 },
    { name: "David Kim", role: "CTO", company: "CloudScale", content: "Outstanding e-commerce platform development. The site handles 10K+ concurrent users with zero downtime. Their attention to performance optimization is remarkable.", rating: 5 },
    { name: "Lisa Wang", role: "Operations Manager", company: "FastTrack Logistics", content: "The booking system SMZenith built streamlined our entire operations. Customer satisfaction went up 45% and no-shows dropped by 60%. Best investment we made.", rating: 5 },
    { name: "James Martinez", role: "Startup Founder", company: "NexGen AI", content: "They built our AI chatbot from scratch and it now handles 80% of customer support queries autonomously. Reduced our support costs by 65%. Highly recommended.", rating: 5 },
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial });
  }

  console.log("Seed data created successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
