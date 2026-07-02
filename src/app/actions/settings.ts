"use server";

import fs from "fs";
import path from "path";

const settingsPath = path.join(process.cwd(), "src/data/settings.json");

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
    if (!fs.existsSync(settingsPath)) {
      const dir = path.dirname(settingsPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(settingsPath, JSON.stringify(defaultSettings, null, 2));
      return defaultSettings;
    }
    const raw = fs.readFileSync(settingsPath, "utf-8");
    return JSON.parse(raw) as SiteSettings;
  } catch {
    return defaultSettings;
  }
}

export async function updateSiteSettings(
  data: Partial<SiteSettings>
): Promise<{ success: boolean; message: string }> {
  try {
    const current = await getSiteSettings();
    const updated: SiteSettings = {
      ...current,
      ...data,
    };

    // Validate URL if provided
    if (updated.heroVideoUrl) {
      try {
        new URL(updated.heroVideoUrl);
      } catch {
        return { success: false, message: "Invalid URL format. Please enter a valid URL." };
      }
    }

    const dir = path.dirname(settingsPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(settingsPath, JSON.stringify(updated, null, 2));
    return { success: true, message: "Settings updated successfully." };
  } catch {
    return { success: false, message: "Failed to save settings. Please try again." };
  }
}
