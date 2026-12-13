import { db } from "@/db";
import { decks } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const subjectId = searchParams.get("id")

    const whereClause = subjectId
        ? eq(decks.id, subjectId)
        : undefined

    const data = await db
        .select({ id: decks.id, name: decks.name, subjectId: decks.subjectId })
        .from(decks)
        .where(subjectId ? whereClause : undefined)
        .orderBy(decks.name)

    return NextResponse.json(data)
}
