import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
    return Response.json(services);
  } catch {
    return Response.json({ error: "Failed to fetch services" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const service = await prisma.service.create({ data: body });
    return Response.json(service, { status: 201 });
  } catch {
    return Response.json({ error: "Failed to create service" }, { status: 500 });
  }
}
