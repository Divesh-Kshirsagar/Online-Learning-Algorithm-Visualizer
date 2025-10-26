/**
 * Blog-specific types and utilities
 */

import { Blog, UserProfile } from "./database";

// Extended blog type with author information
export interface BlogWithAuthor extends Blog {
  author: Pick<UserProfile, "display_name" | "photo_url" | "email"> | null;
}

// Blog card display type (for listing pages)
export interface BlogCardData {
  id: string;
  title: string;
  slug: string;
  image_url: string | null;
  excerpt: string; // First 150 chars of content
  author_name: string;
  author_photo: string | null;
  published_date: string;
  reading_time: number; // Estimated reading time in minutes
}

// Blog filters
export interface BlogFilters {
  published?: boolean;
  author_id?: string;
  search?: string;
  sortBy?: "created_at" | "updated_at" | "title";
  sortOrder?: "asc" | "desc";
}

// Blog form validation schema
export interface BlogFormData {
  title: string;
  slug: string;
  content: string;
  image_url?: string | null;
  published: boolean;
}

// Blog metadata for SEO
export interface BlogMetadata {
  title: string;
  description: string;
  image: string | null;
  author: string;
  publishedTime: string;
  modifiedTime: string;
}
