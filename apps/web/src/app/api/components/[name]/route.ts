import { NextRequest, NextResponse } from "next/server";
import { registry } from "@/registry/registry";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;
  const component = registry.find((c) => c.name === name);
  if (!component) {
    return NextResponse.json({ error: "Component not found" }, { status: 404 });
  }
  return NextResponse.json(component);
}
