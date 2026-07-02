"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Save, Video, ExternalLink, CheckCircle2, AlertCircle, Eye } from "lucide-react";

interface SiteSettings {
  heroVideoUrl: string;
  heroVideoTitle: string;
}

function getYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (
      (parsed.hostname === "www.youtube.com" || parsed.hostname === "youtube.com") &&
      parsed.pathname === "/watch"
    ) {
      return parsed.searchParams.get("v");
    }
    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1) || null;
    }
    if (
      (parsed.hostname === "www.youtube.com" || parsed.hostname === "youtube.com") &&
      parsed.pathname.startsWith("/embed/")
    ) {
      return parsed.pathname.split("/embed/")[1]?.split("?")[0] || null;
    }
  } catch {
    return null;
  }
  return null;
}

function getVimeoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "vimeo.com" || parsed.hostname === "www.vimeo.com") {
      const match = parsed.pathname.match(/^\/(\d+)/);
      return match ? match[1] : null;
    }
  } catch {
    return null;
  }
  return null;
}

function detectPlatform(url: string): string {
  if (!url) return "none";
  const yt = getYouTubeId(url);
  if (yt) return "youtube";
  const vim = getVimeoId(url);
  if (vim) return "vimeo";
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("instagram")) return "instagram";
    if (parsed.hostname.includes("tiktok")) return "tiktok";
    if (parsed.hostname.includes("facebook") || parsed.hostname.includes("fb.watch")) return "facebook";
    return "other";
  } catch {
    return "invalid";
  }
}

const platformLabels: Record<string, { label: string; color: string; note: string }> = {
  youtube: { label: "YouTube", color: "text-red-500", note: "Inline embed supported — visitors can watch on your site." },
  vimeo: { label: "Vimeo", color: "text-blue-500", note: "Inline embed supported — visitors can watch on your site." },
  instagram: { label: "Instagram", color: "text-pink-500", note: "Will open in new tab when clicked (no inline embed)." },
  tiktok: { label: "TikTok", color: "text-gray-800", note: "Will open in new tab when clicked (no inline embed)." },
  facebook: { label: "Facebook", color: "text-blue-600", note: "Will open in new tab when clicked (no inline embed)." },
  other: { label: "External Link", color: "text-gray-600", note: "Will open in new tab when clicked." },
  invalid: { label: "Invalid URL", color: "text-red-600", note: "Please enter a valid URL." },
  none: { label: "No URL", color: "text-gray-400", note: "Enter a video URL to display on the homepage hero." },
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>({
    heroVideoUrl: "",
    heroVideoTitle: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch("/api/settings");
        if (res.ok) {
          const data = await res.json();
          setSettings(data);
        }
      } catch {
        // use defaults
      } finally {
        setIsLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const result = await res.json();
      if (result.success) {
        setMessage({ type: "success", text: result.message });
      } else {
        setMessage({ type: "error", text: result.message });
      }
    } catch {
      setMessage({ type: "error", text: "Network error. Please try again." });
    } finally {
      setIsSaving(false);
    }
  };

  const platform = detectPlatform(settings.heroVideoUrl);
  const platformInfo = platformLabels[platform];
  const youtubeId = getYouTubeId(settings.heroVideoUrl);
  const vimeoId = getVimeoId(settings.heroVideoUrl);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-pulse text-gray-400">Loading settings…</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-heading font-bold text-gray-900">Site Settings</h1>
        <p className="text-gray-500">Manage your homepage hero video and other site-wide configurations.</p>
      </div>

      {/* Status Message */}
      {message && (
        <div
          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium ${
            message.type === "success"
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
          )}
          {message.text}
        </div>
      )}

      {/* Hero Video Settings */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center">
            <Video className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-semibold text-gray-900">Hero Video</h2>
            <p className="text-sm text-gray-500">Displayed on the homepage hero section.</p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Video URL */}
          <div>
            <label htmlFor="heroVideoUrl" className="block text-sm font-medium text-gray-700 mb-1.5">
              Video URL
            </label>
            <Input
              id="heroVideoUrl"
              type="url"
              placeholder="https://www.youtube.com/watch?v=..."
              value={settings.heroVideoUrl}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, heroVideoUrl: e.target.value }))
              }
            />
            {/* Platform Detection Badge */}
            <div className="flex items-center gap-2 mt-2">
              <span className={`text-xs font-semibold ${platformInfo.color}`}>
                {platformInfo.label}
              </span>
              <span className="text-xs text-gray-400">—</span>
              <span className="text-xs text-gray-500">{platformInfo.note}</span>
            </div>
          </div>

          {/* Video Title */}
          <div>
            <label htmlFor="heroVideoTitle" className="block text-sm font-medium text-gray-700 mb-1.5">
              Video Title
            </label>
            <Input
              id="heroVideoTitle"
              type="text"
              placeholder="Welcome to ABBYTO — Your Trusted Aviation Partner"
              value={settings.heroVideoTitle}
              onChange={(e) =>
                setSettings((prev) => ({ ...prev, heroVideoTitle: e.target.value }))
              }
            />
            <p className="text-xs text-gray-400 mt-1.5">
              Displayed below the video thumbnail on the homepage.
            </p>
          </div>
        </div>
      </Card>

      {/* Live Preview */}
      {(youtubeId || vimeoId) && (
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-full bg-purple-50 flex items-center justify-center">
              <Eye className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h2 className="text-lg font-heading font-semibold text-gray-900">Live Preview</h2>
              <p className="text-sm text-gray-500">This is how the video embed will look.</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-900 aspect-video">
            <iframe
              src={
                youtubeId
                  ? `https://www.youtube.com/embed/${youtubeId}?rel=0`
                  : `https://player.vimeo.com/video/${vimeoId}`
              }
              title="Video preview"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </Card>
      )}

      {/* External link preview */}
      {!youtubeId && !vimeoId && settings.heroVideoUrl && platform !== "invalid" && platform !== "none" && (
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-full bg-orange-50 flex items-center justify-center">
              <ExternalLink className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <h2 className="text-lg font-heading font-semibold text-gray-900">External Link Preview</h2>
              <p className="text-sm text-gray-500">This link will open in a new tab when visitors click the video card.</p>
            </div>
          </div>
          <a
            href={settings.heroVideoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary text-sm font-medium hover:underline break-all"
          >
            <ExternalLink className="h-4 w-4 flex-shrink-0" />
            {settings.heroVideoUrl}
          </a>
        </Card>
      )}

      {/* Save Button */}
      <div className="flex items-center gap-4">
        <Button
          variant="primary"
          size="lg"
          onClick={handleSave}
          disabled={isSaving}
          className="min-w-[160px]"
        >
          {isSaving ? (
            "Saving…"
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </>
          )}
        </Button>
        <p className="text-xs text-gray-400">
          Changes apply immediately on the homepage.
        </p>
      </div>
    </div>
  );
}
