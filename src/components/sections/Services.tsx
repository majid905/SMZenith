"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

interface ServiceData {
  id: number;
  title: string;
  slug: string;
  description: string;
  icon: string;
  features: string;
}

interface ServicesProps {
  services: ServiceData[];
}

const defaultServices = [
  {
    id: 1,
    title: "AI Automation",
    slug: "ai-automation",
    description:
      "Streamline your business operations with intelligent AI workflows that reduce manual tasks by 80%.",
    icon: "automation",
    features: JSON.stringify([
      "Workflow Automation",
      "AI Agents",
      "Process Optimization",
      "Data Pipeline",
    ]),
  },
  {
    id: 2,
    title: "AI Chatbot Development",
    slug: "ai-chatbot",
    description:
      "Deploy intelligent chatbots that handle customer queries 24/7 with human-like conversation abilities.",
    icon: "chatbot",
    features: JSON.stringify([
      "NLP Integration",
      "Multi-platform",
      "Analytics Dashboard",
      "Custom Training",
    ]),
  },
  {
    id: 3,
    title: "Website Development",
    slug: "website-development",
    description:
      "Stunning, high-performance websites built with modern frameworks that convert visitors into customers.",
    icon: "web",
    features: JSON.stringify([
      "Responsive Design",
      "SEO Optimized",
      "Fast Loading",
      "CMS Integration",
    ]),
  },
  {
    id: 4,
    title: "Web Application Development",
    slug: "web-app",
    description:
      "Scalable web applications with robust backends, real-time features, and seamless user experiences.",
    icon: "webapp",
    features: JSON.stringify([
      "Full-Stack Dev",
      "API Integration",
      "Real-time Features",
      "Cloud Deployment",
    ]),
  },
  {
    id: 5,
    title: "E-commerce Development",
    slug: "ecommerce",
    description:
      "Feature-rich online stores with payment integration, inventory management, and conversion optimization.",
    icon: "ecommerce",
    features: JSON.stringify([
      "Payment Gateway",
      "Inventory System",
      "Multi-vendor",
      "Analytics",
    ]),
  },
  {
    id: 6,
    title: "CRM Dashboard",
    slug: "crm-dashboard",
    description:
      "Custom CRM solutions that centralize customer data, automate sales pipelines, and boost team productivity.",
    icon: "crm",
    features: JSON.stringify([
      "Lead Management",
      "Sales Pipeline",
      "Reporting",
      "Team Collaboration",
    ]),
  },
  {
    id: 7,
    title: "Booking System",
    slug: "booking-system",
    description:
      "Intelligent booking and reservation systems with calendar management and automated reminders.",
    icon: "booking",
    features: JSON.stringify([
      "Calendar Sync",
      "Auto Reminders",
      "Payment Integration",
      "Multi-Location",
    ]),
  },
  {
    id: 8,
    title: "WhatsApp Automation",
    slug: "whatsapp-automation",
    description:
      "Automate customer communication on WhatsApp with chatbots, broadcasts, and CRM integration.",
    icon: "whatsapp",
    features: JSON.stringify([
      "Auto Replies",
      "Broadcast",
      "CRM Sync",
      "Template Messages",
    ]),
  },
  {
    id: 9,
    title: "Telegram Bot Development",
    slug: "telegram-bot",
    description:
      "Custom Telegram bots for community management, notifications, and business automation.",
    icon: "telegram",
    features: JSON.stringify([
      "Custom Commands",
      "Group Management",
      "Notifications",
      "API Integration",
    ]),
  },
  {
    id: 10,
    title: "Email Automation",
    slug: "email-automation",
    description:
      "Automated email sequences that nurture leads, onboard users, and drive engagement at scale.",
    icon: "email",
    features: JSON.stringify([
      "Drip Campaigns",
      "Segmentation",
      "A/B Testing",
      "Analytics",
    ]),
  },
  {
    id: 11,
    title: "SEO Optimization",
    slug: "seo-optimization",
    description:
      "Data-driven SEO strategies that boost organic traffic, improve rankings, and drive qualified leads.",
    icon: "seo",
    features: JSON.stringify([
      "Technical SEO",
      "Content Strategy",
      "Link Building",
      "Analytics",
    ]),
  },
  {
    id: 12,
    title: "Website Maintenance",
    slug: "website-maintenance",
    description:
      "Ongoing website support including updates, security patches, performance optimization, and monitoring.",
    icon: "maintenance",
    features: JSON.stringify([
      "Security Updates",
      "Performance",
      "Backups",
      "24/7 Monitoring",
    ]),
  },
];

const iconMap: Record<string, React.ReactNode> = {
  automation: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  ),
  chatbot: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
    </svg>
  ),
  web: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  ),
  webapp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
  ecommerce: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
  ),
  crm: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605" />
    </svg>
  ),
  booking: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  ),
  telegram: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
      <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  ),
  seo: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
    </svg>
  ),
  maintenance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-5.1a1.5 1.5 0 010-2.12l.88-.88a1.5 1.5 0 012.12 0l2.93 2.93a1.5 1.5 0 010 2.12l-.83.83zm3.54-6.08l3.54-3.54a1.5 1.5 0 012.12 0l.88.88a1.5 1.5 0 010 2.12l-3.54 3.54M9.75 21H4.5a1.5 1.5 0 01-1.5-1.5v-5.25m16.5-4.5v-3a1.5 1.5 0 00-1.5-1.5h-3" />
    </svg>
  ),
};

export default function Services({ services }: ServicesProps) {
  const data = services.length > 0 ? services : defaultServices;

  return (
    <section id="services" className="relative py-24 lg:py-32 bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-royal/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal/5 rounded-full blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Services"
          title="Solutions That Drive Growth"
          subtitle="From AI automation to full-stack development, we deliver end-to-end digital solutions that transform businesses."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {data.map((service, i) => {
            const features: string[] = (() => {
              try {
                return JSON.parse(service.features);
              } catch {
                return [];
              }
            })();

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl border border-border bg-white p-6 transition-all duration-500 hover:border-royal/20 hover:shadow-2xl hover:shadow-royal/5"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-royal/5 via-transparent to-teal/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-navy/5 text-navy transition-all duration-500 group-hover:bg-royal group-hover:text-white group-hover:shadow-lg group-hover:shadow-royal/25">
                    {iconMap[service.icon] || iconMap.automation}
                  </div>

                  <h3 className="mb-2 text-lg font-bold text-navy group-hover:text-royal transition-colors">
                    {service.title}
                  </h3>

                  <p className="mb-4 text-sm leading-relaxed text-text-secondary line-clamp-2">
                    {service.description}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {features.slice(0, 4).map((f, j) => (
                      <span
                        key={j}
                        className="rounded-full bg-surface-darker px-2.5 py-1 text-xs font-medium text-text-secondary group-hover:bg-royal/10 group-hover:text-royal transition-colors"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`#contact`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                  >
                    Learn More
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
