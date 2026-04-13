import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const customers = await prisma.customer.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(customers);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, plan, status } = body;

  if (!name || !email) {
    return NextResponse.json(
      { error: "Name and email are required" },
      { status: 400 }
    );
  }

  const customer = await prisma.customer.create({
    data: {
      name,
      email,
      plan: plan || "free",
      status: status || "active",
    },
  });

  return NextResponse.json(customer, { status: 201 });
}
