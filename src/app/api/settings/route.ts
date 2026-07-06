import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getSiteSettings, updateSiteSettings } from "@/app/actions/settings";

export async function GET() {
  try {
    const settings = await getSiteSettings();
    return NextResponse.json(settings);
  } catch {
    return NextResponse.json(
      { error: "Failed to load settings." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await updateSiteSettings({
      heroVideoUrl: body.heroVideoUrl ?? undefined,
      heroVideoTitle: body.heroVideoTitle ?? undefined,
    });
    // Purge the cached home page so the new video URL is reflected immediately
    if (result.success) {
      revalidatePath("/");
    }
    return NextResponse.json(result, { status: result.success ? 200 : 400 });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }
}
