"use server";

import { createClient } from "@/utils/supabase/server";

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  author: string;
  publish_date: string;
  last_updated?: string;
  read_time?: string;
  views: number;

  tags: string[];
  created_at: string;
  updated_at: string;
  description: string;
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("publish_date", { ascending: false });

  if (error) {
    console.error("Error fetching blog posts:", error);
    return [];
  }

  return data || [];
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("Error fetching blog post:", error);
    return null;
  }

  return data;
}

export async function trackView(
  slug: string,
  sessionId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    // Validate inputs
    if (!slug || typeof slug !== "string" || slug.trim().length === 0) {
      return { success: false, error: "Invalid slug provided" };
    }

    if (
      !sessionId ||
      typeof sessionId !== "string" ||
      sessionId.trim().length === 0
    ) {
      return { success: false, error: "Invalid session ID provided" };
    }

    const supabase = await createClient();

    const { data: existingView, error: selectError } = await supabase
      .from("blog_interactions")
      .select("id")
      .eq("blog_slug", slug)
      .eq("session_id", sessionId)
      .eq("interaction_type", "view")
      .single();

    if (selectError && selectError.code !== "PGRST116") {
      console.error("Error checking existing view:", selectError);
      return { success: false, error: "Failed to check existing view" };
    }

    if (!existingView) {
      const { error: insertError } = await supabase
        .from("blog_interactions")
        .insert({
          blog_slug: slug,
          session_id: sessionId,
          interaction_type: "view",
        });

      if (insertError) {
        console.error("Error inserting view interaction:", insertError);
        return { success: false, error: "Failed to track view" };
      }
    }

    return { success: true };
  } catch (error) {
    console.error("Unexpected error in trackView:", error);
    return {
      success: false,
      error: "An unexpected error occurred while tracking view",
    };
  }
}
