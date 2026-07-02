import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      where: { isPublished: true },
      include: { author: { select: { name: true } } },
      orderBy: { publishedAt: "desc" },
      take: 6,
    });
    return Response.json(posts);
  } catch {
    return Response.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const post = await prisma.post.create({ data: body });
    return Response.json(post, { status: 201 });
  } catch {
    return Response.json({ error: "Failed to create post" }, { status: 500 });
  }
}
