import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const startDate = new Date(body.startDate);
  const endDate = new Date(body.endDate);
  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime()) || endDate <= startDate) {
    return NextResponse.json({ error: "Invalid date range" }, { status: 400 });
  }

  const created = await prisma.blockedDate.create({
    data: {
      source: "MANUAL",
      startDate,
      endDate,
      rawSummary: body.note?.trim() || null,
    },
  });

  return NextResponse.json(created);
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const block = await prisma.blockedDate.findUnique({ where: { id } });
  if (!block) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (block.source !== "MANUAL") {
    return NextResponse.json({ error: "Only manual blocks can be removed here" }, { status: 400 });
  }

  await prisma.blockedDate.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
