import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Clients from "@/components/sections/Clients";
import Services from "@/components/sections/Services";
import Features from "@/components/sections/Features";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Portfolio from "@/components/sections/Portfolio";
import Process from "@/components/sections/Process";
import Technologies from "@/components/sections/Technologies";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Blog from "@/components/sections/Blog";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";

async function getData() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  async function safeFetch(path: string) {
    try {
      const res = await fetch(`${baseUrl}/api${path}`, {
        cache: "no-store",
      });
      if (res.ok) return res.json();
      return [];
    } catch {
      return [];
    }
  }

  const [slides, services, portfolio, plans, testimonials, faqs, posts] =
    await Promise.all([
      safeFetch("/hero"),
      safeFetch("/services"),
      safeFetch("/portfolio"),
      safeFetch("/pricing"),
      safeFetch("/testimonials"),
      safeFetch("/faq"),
      safeFetch("/posts"),
    ]);

  return { slides, services, portfolio, plans, testimonials, faqs, posts };
}

export default async function Home() {
  const { slides, services, portfolio, plans, testimonials, faqs, posts } =
    await getData();

  return (
    <>
      <Navbar />
      <main>
        <Hero slides={slides} />
        <Clients />
        <Services services={services} />
        <Features />
        <WhyChooseUs />
        <Portfolio items={portfolio} />
        <Process />
        <Technologies />
        <Pricing plans={plans} />
        <Testimonials testimonials={testimonials} />
        <Blog posts={posts} />
        <FAQ faqs={faqs} />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
