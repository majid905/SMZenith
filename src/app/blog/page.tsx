import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogList from "@/components/pages/BlogList";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Blog | SMZenith - AI Automation & Web Development Insights",
  description:
    "Read the latest insights on AI automation, web development, chatbots, SEO, and digital transformation from the SMZenith team.",
};

async function getPosts() {
  try {
    const posts = await prisma.post.findMany({
      where: { isPublished: true },
      include: { author: { select: { name: true } } },
      orderBy: { publishedAt: "desc" },
    });
    return posts;
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <Navbar />
      <BlogList posts={posts} />
      <Footer />
    </>
  );
}
