"use client";

import { useEffect } from "react";
import { Calendar, User, Eye } from "lucide-react";
import { trackView } from "@/app/blogs/actions";

interface BlogMetadataProps {
  slug: string;
  title: string;
  author: string;
  publishDate: string;
  readTime?: string;
  views?: number;
  tags?: string[];
  lastUpdated?: string;
}

export default function BlogMetadata({
  slug,
  title,
  author,
  publishDate,
  readTime = "5 min read",
  views = 0,
  tags = [],
  lastUpdated,
}: BlogMetadataProps) {
  useEffect(() => {
    const handleViewTracking = async () => {
      const getOrCreateSessionId = () => {
        if (typeof window === "undefined") return null;

        try {
          let id = localStorage.getItem("blog_session_id");
          if (!id) {
            id = crypto.randomUUID();
            localStorage.setItem("blog_session_id", id);
          }
          return id;
        } catch (error) {
          console.error("Error accessing localStorage:", error);
          // Fallback to a temporary session ID if localStorage fails
          return crypto.randomUUID();
        }
      };

      // Validate slug before proceeding
      if (!slug || typeof slug !== "string") {
        console.error("Invalid slug provided for view tracking");
        return;
      }

      const sessionId = getOrCreateSessionId();
      if (sessionId) {
        try {
          const result = await trackView(slug, sessionId);

          if (!result.success) {
            console.error("Failed to track view:", result.error);
            // Could optionally retry or show user feedback here
          }
        } catch (error) {
          console.error("Network error while tracking view:", error);
          // Could implement retry logic or offline queue here
        }
      } else {
        console.error("Failed to generate session ID for view tracking");
      }
    };

    // Add a small delay to ensure the page has loaded
    const timer = setTimeout(handleViewTracking, 1000);
    return () => clearTimeout(timer);
  }, [slug]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatViews = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  return (
    <div className="mb-8 pb-6 border-b-4 border-border">
      <h1 className="text-4xl font-bold text-foreground mb-6 leading-tight">
        {title}
      </h1>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-foreground/70">
          <div className="flex items-center gap-2">
            <User size={16} />
            <span className="font-medium">{author}</span>
          </div>

          <div className="flex items-center gap-2">
            <Calendar size={16} />
            <span>{formatDate(publishDate)}</span>
          </div>

          <div className="flex items-center gap-2">
            <Eye size={16} />
            <span>{formatViews(views)} views</span>
          </div>

          <span className="hidden sm:inline text-foreground/50">•</span>
          <span>{readTime}</span>
        </div>
      </div>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs font-medium bg-main/20 border-2 border-border rounded-base text-foreground"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {lastUpdated && (
        <div className="text-xs text-foreground/50 mb-2">
          Last updated: {formatDate(lastUpdated)}
        </div>
      )}
    </div>
  );
}
