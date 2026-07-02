"use client";

import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Play, X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface HeroSectionProps {
  videoUrl?: string;
  videoTitle?: string;
}

/**
 * Extracts a YouTube video ID from various URL formats.
 * Returns null if not a YouTube URL.
 */
function getYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    // youtube.com/watch?v=ID
    if (
      (parsed.hostname === "www.youtube.com" || parsed.hostname === "youtube.com") &&
      parsed.pathname === "/watch"
    ) {
      return parsed.searchParams.get("v");
    }
    // youtu.be/ID
    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1) || null;
    }
    // youtube.com/embed/ID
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

/**
 * Extracts a Vimeo video ID from various URL formats.
 * Returns null if not a Vimeo URL.
 */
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

/**
 * Returns the thumbnail URL for a YouTube video.
 */
function getYouTubeThumbnail(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

export default function HeroSection({ videoUrl, videoTitle }: HeroSectionProps) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const youtubeId = videoUrl ? getYouTubeId(videoUrl) : null;
  const vimeoId = videoUrl ? getVimeoId(videoUrl) : null;
  const isEmbeddable = !!(youtubeId || vimeoId);
  const hasVideo = !!videoUrl;

  const thumbnailUrl = youtubeId
    ? getYouTubeThumbnail(youtubeId)
    : "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop";

  const embedUrl = youtubeId
    ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`
    : vimeoId
      ? `https://player.vimeo.com/video/${vimeoId}?autoplay=1`
      : null;

  const handleVideoClick = () => {
    if (isEmbeddable) {
      setIsLightboxOpen(true);
    } else if (videoUrl) {
      window.open(videoUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      <div className="relative bg-[#002537] overflow-hidden min-h-[600px] flex items-center">
        {/* Background with dark overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop"
            alt="Aviation background"
            fill
            className="object-cover opacity-20"
            priority
          />
          {/* Gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#002537]/80 via-[#002537]/60 to-[#003087]/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className={`grid gap-12 items-center ${hasVideo ? "lg:grid-cols-2" : "grid-cols-1"}`}>
            {/* Left Column: Text */}
            <div className="text-center lg:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6"
              >
                Reliable Flights,<br />
                <span className="text-secondary">Personal Service</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed lg:pr-4"
              >
                Experience the pinnacle of aviation logistics and executive travel. We bridge the gap between global cargo solutions and executive passenger aviation.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button variant="urgent" size="lg" asChild>
                  <Link href="/#quote">Get Flight Quote</Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="/flights">Browse Flights</Link>
                </Button>
              </motion.div>
            </div>

            {/* Right Column: Video Card */}
            {hasVideo && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, x: 30 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex justify-center lg:justify-end"
              >
                <div
                  className="relative group cursor-pointer w-full max-w-md lg:max-w-lg"
                  onClick={handleVideoClick}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter") handleVideoClick(); }}
                  aria-label={isEmbeddable ? `Play video: ${videoTitle || "Welcome video"}` : `Open video: ${videoTitle || "Welcome video"}`}
                >
                  {/* Glassmorphism card */}
                  <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-white/5 backdrop-blur-sm shadow-2xl">
                    {/* Thumbnail */}
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={thumbnailUrl}
                        alt={videoTitle || "Company welcome video"}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 500px"
                      />
                      {/* Dark overlay on thumbnail */}
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300" />

                      {/* Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative">
                          {/* Pulsing ring */}
                          <div className="absolute inset-0 rounded-full bg-white/20 animate-ping" style={{ animationDuration: "2s" }} />
                          <div className="relative h-16 w-16 md:h-20 md:w-20 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl group-hover:bg-white transition-colors duration-300 group-hover:scale-110 transform">
                            {isEmbeddable ? (
                              <Play className="h-7 w-7 md:h-8 md:w-8 text-[#002537] ml-1" fill="#002537" />
                            ) : (
                              <ExternalLink className="h-7 w-7 md:h-8 md:w-8 text-[#002537]" />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Video title bar */}
                    <div className="px-5 py-3.5 bg-white/5 backdrop-blur-md border-t border-white/10">
                      <p className="text-white/90 text-sm font-medium truncate">
                        {videoTitle || "Watch Our Welcome Video"}
                      </p>
                      <p className="text-white/50 text-xs mt-0.5">
                        {isEmbeddable ? "Click to play" : "Opens in new tab"}
                      </p>
                    </div>
                  </div>

                  {/* Decorative glow */}
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-secondary/20 via-transparent to-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && embedUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            onClick={() => setIsLightboxOpen(false)}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-4 right-4 md:top-6 md:right-6 z-10 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
              aria-label="Close video"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Video Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={embedUrl}
                title={videoTitle || "Video player"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
