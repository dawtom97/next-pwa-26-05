import { NextResponse } from "next/server";
import users from "@/data/users.json";

export const dynamic = "force-static"

export async function GET() {
  // sztuczne opóźnienie
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return NextResponse.json(users);
}