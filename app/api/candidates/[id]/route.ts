import { NextResponse } from "next/server";
import { candidatesDB } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  // ❌ VULNERABLE : Searching directly by ID without verifying the owner
  const candidate = candidatesDB.find((c) => c.id === id);

  if (!candidate) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(candidate);
}
