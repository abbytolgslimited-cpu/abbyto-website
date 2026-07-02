"use server";

import { createClient } from "@/lib/supabase/server";

export interface SiteSettings {
  heroVideoUrl: string;
  heroVideoTitle: string;
}

const defaultSettings: SiteSettings = {
  heroVideoUrl: "https://www.youtube.com/watch?v=C0DPdy98e4c",
  heroVideoTitle: "Welcome to ABBYTO — Your Trusted Aviation Partner",
};

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("settings")
      .select("hero_video_url, hero_video_title")
      .eq("id", 1)
      .single();

    if (error || !data) {
      return defaultSettings;
    }

    return {
      heroVideoUrl: data.hero_video_url,
      heroVideoTitle: data.hero_video_title,
    };
  } catch {
    return defaultSettings;
  }
}

export async function updateSiteSettings(
  input: Partial<SiteSettings>
): Promise<{ success: boolean; message: string }> {
  try {
    // Validate URL if provided
    if (input.heroVideoUrl) {
      try {
        new URL(input.heroVideoUrl);
      } catch {
        return {
          success: false,
          message: "Invalid URL format. Please enter a valid URL.",
        };
      }
    }

    const supabase = await createClient();
    const { error } = await supabase
      .from("settings")
      .update({
        ...(input.heroVideoUrl !== undefined && {
          hero_video_url: input.heroVideoUrl,
        }),
        ...(input.heroVideoTitle !== undefined && {
          hero_video_title: input.heroVideoTitle,
        }),
        updated_at: new Date().toISOString(),
      })
      .eq("id", 1);

    if (error) {
      console.error("Failed to update settings:", error.message);
      return {
        success: false,
        message: "Failed to save settings. Please try again.",
      };
    }

    return { success: true, message: "Settings updated successfully." };
  } catch {
    return {
      success: false,
      message: "Failed to save settings. Please try again.",
    };
  }
}
