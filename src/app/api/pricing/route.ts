import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const plans = await prisma.pricingPlan.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
    return Response.json(plans);
  } catch {
    return Response.json({ error: "Failed to fetch pricing" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const plan = await prisma.pricingPlan.create({ data: body });
    return Response.json(plan, { status: 201 });
  } catch {
    return Response.json({ error: "Failed to create plan" }, { status: 500 });
  }
}
