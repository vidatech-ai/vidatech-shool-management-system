import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { lookupSchema, schoolLoginUrl, tooManyAttempts } from "@/modules/school-lookup";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooManyAttempts(ip)) {
    return NextResponse.json({ error: "Too many attempts, try again in a minute" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = lookupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid school code" }, { status: 400 });
  }

  try {
    const school = await prisma.school.findUnique({
      where: { code: parsed.data.code },
      select: { slug: true },
    });
    if (!school) return NextResponse.json({ error: "School code not found" }, { status: 404 });
    return NextResponse.json({ url: schoolLoginUrl(school.slug) });
  } catch (e) {
    console.error("school lookup failed", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Could not check the code, try again" }, { status: 500 });
  }
}
