import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return Response.json(
        { error: "Name, email, subject, and message are required" },
        { status: 400 }
      );
    }

    const contact = await prisma.contact.create({
      data: { name, email, phone: phone || null, subject, message },
    });

    return Response.json({ success: true, id: contact.id });
  } catch {
    return Response.json(
      { error: "Failed to submit contact form" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const contacts = await prisma.contact.findMany({
      orderBy: { createdAt: "desc" },
    });
    return Response.json(contacts);
  } catch {
    return Response.json({ error: "Failed to fetch contacts" }, { status: 500 });
  }
}
