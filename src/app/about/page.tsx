import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutContent from "@/components/pages/AboutContent";

export const metadata = {
  title: "About Us | SMZenith - AI Automation & Web Development Agency",
  description:
    "Learn about SMZenith — our mission, team, values, and how we help businesses grow through AI automation and premium web development.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <AboutContent />
      <Footer />
    </>
  );
}
