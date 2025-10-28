import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const supabase = await createClient();

    // Get the current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Fetch or create user profile
    let { data: profile, error: profileError } = await supabase
      .from("user_profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (profileError) {
      console.error("Profile fetch error:", profileError);
      return NextResponse.json(
        { error: "Failed to fetch profile", details: profileError.message },
        { status: 500 }
      );
    }

    // If profile doesn't exist, create it
    if (!profile) {
      const { data: newProfile, error: createError } = await supabase
        .from("user_profiles")
        .insert({
          id: user.id,
          email: user.email || "",
          display_name: user.user_metadata?.full_name || null,
          photo_url: user.user_metadata?.avatar_url || null,
          subscription_tier: "free",
          is_admin: false,
        })
        .select()
        .single();

      if (createError) {
        console.error("Profile creation error:", createError);
        return NextResponse.json(
          { error: "Failed to create profile", details: createError.message },
          { status: 500 }
        );
      }

      profile = newProfile;
    }

    // Fetch lesson progress
    const { data: lessonProgress, error: progressError } = await supabase
      .from("user_lesson_progress")
      .select("*")
      .eq("user_id", user.id)
      .order("completed_at", { ascending: false });

    if (progressError) {
      console.error("Lesson progress fetch error:", progressError);
    }

    // Fetch saved visualizations
    const { data: savedVisualizations, error: vizError } = await supabase
      .from("saved_visualizations")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (vizError) {
      console.error("Saved visualizations fetch error:", vizError);
    }

    return NextResponse.json({
      profile,
      lessonProgress: lessonProgress || [],
      savedVisualizations: savedVisualizations || [],
    });
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
