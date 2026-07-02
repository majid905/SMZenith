import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "desc" },
    });
    return Response.json(testimonials);
  } catch {
    return Response.json({ error: "Failed to fetch testimonials" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const testimonial = await prisma.testimonial.create({ data: body });
    return Response.json(testimonial, { status: 201 });
  } catch {
    return Response.json({ error: "Failed to create testimonial" }, { status: 500 });
  }
}
