/**
 * Blog database queries
 * Server-side functions for blog CRUD operations
 * 
 * IMPORTANT: These queries require a foreign key constraint between blogs and user_profiles.
 * Run the migration in docs/add-blogs-user-profiles-fk.sql to add the FK constraint.
 * 
 * The FK allows PostgREST to join: blogs.author_id -> user_profiles.id
 */

import { createClient } from "@/lib/supabase/server";
import type {
  Blog,
  CreateBlogInput,
  UpdateBlogInput,
  BlogWithAuthor,
  PaginatedResponse,
} from "@/types/database";
import type { BlogFilters } from "@/types/blog";

/**
 * Get all published blogs with author information
 */
export async function getPublishedBlogs(
  filters?: BlogFilters,
  page = 1,
  pageSize = 10
): Promise<PaginatedResponse<BlogWithAuthor>> {
  const supabase = await createClient();

  let query = supabase
    .from("blogs")
    .select(
      `
      *,
      author:user_profiles(display_name, photo_url, email)
    `,
      { count: "exact" }
    )
    .eq("published", true);

  // Apply filters
  if (filters?.author_id) {
    query = query.eq("author_id", filters.author_id);
  }

  if (filters?.search) {
    query = query.or(`title.ilike.%${filters.search}%,content.ilike.%${filters.search}%`);
  }

  // Apply sorting
  const sortBy = filters?.sortBy || "created_at";
  const sortOrder = filters?.sortOrder || "desc";
  query = query.order(sortBy, { ascending: sortOrder === "asc" });

  // Apply pagination
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  query = query.range(from, to);

  const { data, error, count } = await query;

  if (error) {
    console.error("Error fetching published blogs:", error);
    throw error;
  }

  return {
    data: (data as BlogWithAuthor[]) || [],
    total: count || 0,
    page,
    pageSize,
    totalPages: Math.ceil((count || 0) / pageSize),
  };
}

/**
 * Get all blogs (including unpublished) - Admin only
 */
export async function getAllBlogs(
  filters?: BlogFilters,
  page = 1,
  pageSize = 10
): Promise<PaginatedResponse<BlogWithAuthor>> {
  const supabase = await createClient();

  let query = supabase
    .from("blogs")
    .select(
      `
      *,
      author:user_profiles(display_name, photo_url, email)
    `,
      { count: "exact" }
    );

  // Apply filters
  if (filters?.published !== undefined) {
    query = query.eq("published", filters.published);
  }

  if (filters?.author_id) {
    query = query.eq("author_id", filters.author_id);
  }

  if (filters?.search) {
    query = query.or(`title.ilike.%${filters.search}%,content.ilike.%${filters.search}%`);
  }

  // Apply sorting
  const sortBy = filters?.sortBy || "created_at";
  const sortOrder = filters?.sortOrder || "desc";
  query = query.order(sortBy, { ascending: sortOrder === "asc" });

  // Apply pagination
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  query = query.range(from, to);

  const { data, error, count } = await query;

  if (error) {
    console.error("Error fetching all blogs:", error);
    throw error;
  }

  return {
    data: (data as BlogWithAuthor[]) || [],
    total: count || 0,
    page,
    pageSize,
    totalPages: Math.ceil((count || 0) / pageSize),
  };
}

/**
 * Get a single blog by slug with author information
 */
export async function getBlogBySlug(slug: string): Promise<BlogWithAuthor | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .select(
      `
      *,
      author:user_profiles(display_name, photo_url, email)
    `
    )
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("Error fetching blog by slug:", error);
    return null;
  }

  return data as BlogWithAuthor;
}

/**
 * Get a single blog by ID with author information
 */
export async function getBlogById(id: string): Promise<BlogWithAuthor | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .select(
      `
      *,
      author:user_profiles(display_name, photo_url, email)
    `
    )
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching blog by ID:", error);
    return null;
  }

  return data as BlogWithAuthor;
}

/**
 * Create a new blog
 */
export async function createBlog(input: CreateBlogInput): Promise<Blog | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .insert({
      ...input,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating blog:", error);
    throw error;
  }

  return data as Blog;
}

/**
 * Update an existing blog
 */
export async function updateBlog(id: string, input: UpdateBlogInput): Promise<Blog | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .update({
      ...input,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error updating blog:", error);
    throw error;
  }

  return data as Blog;
}

/**
 * Delete a blog
 */
export async function deleteBlog(id: string): Promise<boolean> {
  const supabase = await createClient();

  const { error } = await supabase.from("blogs").delete().eq("id", id);

  if (error) {
    console.error("Error deleting blog:", error);
    throw error;
  }

  return true;
}

/**
 * Get latest published blogs (for homepage)
 */
export async function getLatestBlogs(limit = 3): Promise<BlogWithAuthor[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("blogs")
    .select(
      `
      *,
      author:user_profiles!author_id (
        display_name,
        photo_url,
        email
      )
    `
    )
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Error fetching latest blogs:", error);
    return [];
  }

  return (data as BlogWithAuthor[]) || [];
}

/**
 * Check if a slug already exists
 */
export async function checkSlugExists(slug: string, excludeId?: string): Promise<boolean> {
  const supabase = await createClient();

  let query = supabase.from("blogs").select("id").eq("slug", slug);

  if (excludeId) {
    query = query.neq("id", excludeId);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error checking slug existence:", error);
    return false;
  }

  return (data?.length || 0) > 0;
}
