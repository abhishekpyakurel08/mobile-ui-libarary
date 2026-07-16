import { NextResponse } from "next/server";
import { registry, tokenCodes } from "@/registry/registry";

export async function GET() {
  return NextResponse.json({ registry, tokenCodes });
}
