
import { db } from "@/lib/db";
import { files } from "@/lib/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const queryUserId = request.nextUrl.searchParams.get("userId");

    if (!queryUserId || queryUserId !== userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    
    const userFiles = await db
      .select()
      .from(files)
      .where(eq(files.userId, userId));

    
    return NextResponse.json({ UserFiles: userFiles });
  } catch (error) {
    return NextResponse.json(
      { error: "Error in fetching files" },
      { status: 500 }
    );
  }
}