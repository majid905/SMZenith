import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BlogDetail from "@/components/pages/BlogDetail";
import { prisma } from "@/lib/prisma";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getPost(slug: string) {
  try {
    const post = await prisma.post.findUnique({
      where: { slug },
      include: { author: { select: { name: true } } },
    });
    return post;
  } catch {
    return null;
  }
}

async function getRelatedPosts(category: string, excludeSlug: string) {
  try {
    const posts = await prisma.post.findMany({
      where: {
        category,
        slug: { not: excludeSlug },
        isPublished: true,
      },
      take: 3,
      orderBy: { publishedAt: "desc" },
    });
    return posts;
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post Not Found | SMZenith" };

  return {
    title: `${post.title} | SMZenith Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : [],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const related = await getRelatedPosts(post.category, post.slug);

  return (
    <>
      <Navbar />
      <BlogDetail post={post} relatedPosts={related} />
      <Footer />
    </>
  );
}
