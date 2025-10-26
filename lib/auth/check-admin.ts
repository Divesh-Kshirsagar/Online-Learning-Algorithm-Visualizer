/**
 * Admin authorization helper
 * Checks if a user has admin privileges
 */

import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/lib/supabase/queries/profiles";

/**
 * Check if the current user is an admin
 * @returns true if user is admin, false otherwise
 */
export async function isAdmin(): Promise<boolean> {
  const supabase = await createClient();

  // Get current user
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return false;
  }

  // Check user profile for admin flag
  const profile = await getProfile(user.id);

  return profile?.is_admin ?? false;
}

/**
 * Check if a specific user ID is an admin
 * @param userId - The user ID to check
 * @returns true if user is admin, false otherwise
 */
export async function isUserAdmin(userId: string): Promise<boolean> {
  const profile = await getProfile(userId);
  return profile?.is_admin ?? false;
}

/**
 * Require admin access - throws error if not admin
 * Use this in server actions/API routes that require admin access
 */
export async function requireAdmin(): Promise<void> {
  const adminStatus = await isAdmin();

  if (!adminStatus) {
    throw new Error("Unauthorized: Admin access required");
  }
}

/**
 * Get current user ID or throw error
 */
export async function getCurrentUserId(): Promise<string> {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("Unauthorized: User not authenticated");
  }

  return user.id;
}
