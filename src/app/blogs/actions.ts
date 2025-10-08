"use server";

import { createClient } from "@/utils/supabase/server";
import { Resend } from "resend";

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

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  recaptchaToken: string;
}

async function verifyRecaptcha(token: string): Promise<boolean> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;

  try {
    const response = await fetch(
      `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    const data = await response.json();
    return data.success;
  } catch (error) {
    console.error("Error verifying reCAPTCHA:", error);
    return false;
  }
}

export async function sendContactEmail(
  formData: ContactFormData
): Promise<{ success: boolean; error?: string }> {
  try {
    const { name, email, message, recaptchaToken } = formData;

    if (!name || !email || !message || !recaptchaToken) {
      return { success: false, error: "Missing required fields" };
    }

    // Verify reCAPTCHA
    const isRecaptchaValid = await verifyRecaptcha(recaptchaToken);
    if (!isRecaptchaValid) {
      return { success: false, error: "reCAPTCHA verification failed" };
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: "Contact Form <pavelstanoev@wehunt.dev>",
      to: ["pstpogo@gmail.com"],
      replyTo: email,
      subject: `New Contact Form Message from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
      text: `
        New Contact Form Submission
        
        Name: ${name}
        Email: ${email}
        Message: ${message}
      `,
    });

    if (error) {
      console.error("Error sending email:", error);
      return { success: false, error: "Failed to send email" };
    }

    console.log("Email sent successfully:", data);
    return { success: true };
  } catch (error) {
    console.error("Unexpected error in sendContactEmail:", error);
    return {
      success: false,
      error: "An unexpected error occurred while sending email",
    };
  }
}
