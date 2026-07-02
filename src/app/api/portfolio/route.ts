import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const items = await prisma.portfolio.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
    return Response.json(items);
  } catch {
    return Response.json({ error: "Failed to fetch portfolio" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const item = await prisma.portfolio.create({ data: body });
    return Response.json(item, { status: 201 });
  } catch {
    return Response.json({ error: "Failed to create portfolio item" }, { status: 500 });
  }
}
