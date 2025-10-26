/**
 * User profile database queries
 * Server-side functions for profile operations
 */

import { createClient } from "@/lib/supabase/server";
import type {
  UserProfile,
  CreateUserProfileInput,
  UpdateUserProfileInput,
  UserProfileWithStats,
  UserLessonProgress,
} from "@/types/database";

/**
 * Get user profile by user ID
 */
export async function getProfile(userId: string): Promise<UserProfile | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("user_profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) {
    console.error("Error fetching profile:", error);
    return null;
  }

  return data as UserProfile;
}

/**
 * Get user profile with stats (completed lessons, saved visualizations)
 */
export async function getProfileWithStats(userId: string): Promise<UserProfileWithStats | null> {
  const supabase = await createClient();

  // Get profile
  const { data: profile, error: profileError } = await supabase
    .from("user_profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (profileError) {
    console.error("Error fetching profile:", profileError);
    return null;
  }

  // Get completed lessons count
  const { count: completedCount } = await supabase
    .from("user_lesson_progress")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);

  // Get saved visualizations count
  const { count: savedCount } = await supabase
    .from("saved_visualizations")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);

  return {
    ...(profile as UserProfile),
    completed_lessons_count: completedCount || 0,
    saved_visualizations_count: savedCount || 0,
  };
}

/**
 * Create a new user profile (called after signup)
 */
export async function createProfile(
  input: CreateUserProfileInput
): Promise<UserProfile | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("user_profiles")
    .insert({
      ...input,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating profile:", error);
    throw error;
  }

  return data as UserProfile;
}

/**
 * Update user profile
 */
export async function updateProfile(
  userId: string,
  input: UpdateUserProfileInput
): Promise<UserProfile | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("user_profiles")
    .update({
      ...input,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId)
    .select()
    .single();

  if (error) {
    console.error("Error updating profile:", error);
    throw error;
  }

  return data as UserProfile;
}

/**
 * Get user's completed lessons
 */
export async function getUserProgress(userId: string): Promise<UserLessonProgress[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("user_lesson_progress")
    .select("*")
    .eq("user_id", userId)
    .order("completed_at", { ascending: false });

  if (error) {
    console.error("Error fetching user progress:", error);
    return [];
  }

  return (data as UserLessonProgress[]) || [];
}

/**
 * Mark a lesson as completed
 */
export async function markLessonCompleted(
  userId: string,
  lessonSlug: string
): Promise<UserLessonProgress | null> {
  const supabase = await createClient();

  // Check if already completed
  const { data: existing } = await supabase
    .from("user_lesson_progress")
    .select("*")
    .eq("user_id", userId)
    .eq("lesson_slug", lessonSlug)
    .single();

  if (existing) {
    return existing as UserLessonProgress;
  }

  // Mark as completed
  const { data, error } = await supabase
    .from("user_lesson_progress")
    .insert({
      user_id: userId,
      lesson_slug: lessonSlug,
      completed_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error("Error marking lesson completed:", error);
    throw error;
  }

  return data as UserLessonProgress;
}

/**
 * Check if user has completed a specific lesson
 */
export async function hasCompletedLesson(
  userId: string,
  lessonSlug: string
): Promise<boolean> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("user_lesson_progress")
    .select("id")
    .eq("user_id", userId)
    .eq("lesson_slug", lessonSlug)
    .single();

  if (error) {
    return false;
  }

  return !!data;
}

/**
 * Get user's saved visualizations
 */
export async function getSavedVisualizations(userId: string) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("saved_visualizations")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching saved visualizations:", error);
    return [];
  }

  return data || [];
}

/**
 * Check if display name is already taken
 */
export async function isDisplayNameTaken(
  displayName: string,
  excludeUserId?: string
): Promise<boolean> {
  const supabase = await createClient();

  let query = supabase
    .from("user_profiles")
    .select("id")
    .eq("display_name", displayName);

  if (excludeUserId) {
    query = query.neq("id", excludeUserId);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error checking display name:", error);
    return false;
  }

  return (data?.length || 0) > 0;
}
