import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const slides = await prisma.heroSlide.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
    return Response.json(slides);
  } catch {
    return Response.json({ error: "Failed to fetch hero slides" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const slide = await prisma.heroSlide.create({ data: body });
    return Response.json(slide, { status: 201 });
  } catch {
    return Response.json({ error: "Failed to create slide" }, { status: 500 });
  }
}
