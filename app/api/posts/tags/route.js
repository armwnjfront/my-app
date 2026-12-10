
import { getAllTags } from "@/lib/tag";
import { NextResponse } from "next/server";

export async function GET() {
  const tags = await getAllTags();

  return NextResponse.json(tags);
}
