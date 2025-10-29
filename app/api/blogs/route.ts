import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// Validation schema
const blogSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .max(200, "Slug too long")
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
  content: z.string().min(1, "Content is required"),
  image_url: z.string().url("Invalid image URL").nullable().optional(),
  published: z.boolean().default(false),
});

/**
 * POST /api/blogs
 * Create a new blog post
 */
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Check authentication
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Parse and validate request body
    const body = await request.json();
    const validatedData = blogSchema.parse(body);

    // Check if slug already exists
    const { data: existingBlog } = await supabase
      .from("blogs")
      .select("id")
      .eq("slug", validatedData.slug)
      .maybeSingle();

    if (existingBlog) {
      return NextResponse.json({ error: "Slug already exists" }, { status: 400 });
    }

    // Create the blog
    const { data: blog, error: createError } = await supabase
      .from("blogs")
      .insert({
        ...validatedData,
        author_id: user.id,
      })
      .select()
      .single();

    if (createError) {
      console.error("Blog creation error:", createError);
      return NextResponse.json(
        { error: "Failed to create blog", details: createError.message },
        { status: 500 }
      );
    }

    return NextResponse.json(blog, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Validation error", details: error.errors }, { status: 400 });
    }

    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
