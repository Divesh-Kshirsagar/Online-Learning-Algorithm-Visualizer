import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// Validation schema for updates
const updateBlogSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  slug: z
    .string()
    .min(1)
    .max(200)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
  content: z.string().min(1).optional(),
  image_url: z.string().url().nullable().optional(),
  published: z.boolean().optional(),
});

/**
 * GET /api/blogs/[id]
 * Get a single blog post by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    // Check authentication
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Fetch the blog
    const { data: blog, error: fetchError } = await supabase
      .from("blogs")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !blog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    // Check if user can access this blog (owner or admin or published)
    if (blog.author_id !== user.id && !blog.published) {
      // Check if user is admin
      const { data: profile } = await supabase
        .from("user_profiles")
        .select("is_admin")
        .eq("id", user.id)
        .single();

      if (!profile?.is_admin) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    }

    return NextResponse.json(blog);
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/blogs/[id]
 * Update an existing blog post
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    // Check authentication
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Fetch the existing blog
    const { data: existingBlog, error: fetchError } = await supabase
      .from("blogs")
      .select("*, author:user_profiles!author_id(is_admin)")
      .eq("id", id)
      .single();

    if (fetchError || !existingBlog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    // Check ownership or admin status
    const isAdmin = existingBlog.author?.is_admin || false;
    if (existingBlog.author_id !== user.id && !isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Parse and validate request body
    const body = await request.json();
    const validatedData = updateBlogSchema.parse(body);

    // If slug is being changed, check for conflicts
    if (validatedData.slug && validatedData.slug !== existingBlog.slug) {
      const { data: slugConflict } = await supabase
        .from("blogs")
        .select("id")
        .eq("slug", validatedData.slug)
        .neq("id", id)
        .maybeSingle();

      if (slugConflict) {
        return NextResponse.json({ error: "Slug already exists" }, { status: 400 });
      }
    }

    // Update the blog
    const { data: updatedBlog, error: updateError } = await supabase
      .from("blogs")
      .update(validatedData)
      .eq("id", id)
      .select()
      .single();

    if (updateError) {
      console.error("Blog update error:", updateError);
      return NextResponse.json(
        { error: "Failed to update blog", details: updateError.message },
        { status: 500 }
      );
    }

    return NextResponse.json(updatedBlog);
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

/**
 * DELETE /api/blogs/[id]
 * Delete a blog post
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();

    // Check authentication
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Fetch the existing blog
    const { data: existingBlog, error: fetchError } = await supabase
      .from("blogs")
      .select("*, author:user_profiles!author_id(is_admin)")
      .eq("id", id)
      .single();

    if (fetchError || !existingBlog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    // Check ownership or admin status
    const isAdmin = existingBlog.author?.is_admin || false;
    if (existingBlog.author_id !== user.id && !isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Delete the blog
    const { error: deleteError } = await supabase.from("blogs").delete().eq("id", id);

    if (deleteError) {
      console.error("Blog deletion error:", deleteError);
      return NextResponse.json(
        { error: "Failed to delete blog", details: deleteError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
