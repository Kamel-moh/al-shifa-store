import { NextResponse } from "next/server";
import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await db.run(sql`SELECT 1`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("❌ خطأ في فحص الصحة:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}