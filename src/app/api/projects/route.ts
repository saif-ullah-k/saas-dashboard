import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const projects = await prisma.project.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(projects);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, description, status, priority, userId } = body;

  if (!name || !userId) {
    return NextResponse.json(
      { error: "Name and userId are required" },
      { status: 400 }
    );
  }

  const project = await prisma.project.create({
    data: {
      name,
      description,
      status: status || "active",
      priority: priority || "medium",
      userId,
    },
    include: { user: true },
  });

  return NextResponse.json(project, { status: 201 });
}
