/**
 * DSA Progress API
 * Endpoints for tracking user progress on DSA Sheet problems
 */

import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import type { DSAProgress, CreateDSAProgressInput, UpdateDSAProgressInput } from "@/types/database";

/**
 * GET /api/dsa-progress
 * Fetch all progress for authenticated user
 */
export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data, error } = await supabase
      .from("dsa_progress")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching DSA progress:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ progress: data || [] }, { status: 200 });
  } catch (error) {
    console.error("Unexpected error in GET /api/dsa-progress:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/dsa-progress
 * Create or update progress for a problem (upsert)
 */
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body: CreateDSAProgressInput = await request.json();

    // Validate required fields
    if (!body.problem_id || !body.problem_name || !body.concept) {
      return NextResponse.json(
        { error: "Missing required fields: problem_id, problem_name, concept" },
        { status: 400 }
      );
    }

    // Upsert: Insert or update if exists
    const { data, error } = await supabase
      .from("dsa_progress")
      .upsert(
        {
          user_id: user.id,
          problem_id: body.problem_id,
          problem_name: body.problem_name,
          concept: body.concept,
          is_completed: body.is_completed ?? false,
          notes: body.notes ?? null,
        },
        {
          onConflict: "user_id,problem_id",
          ignoreDuplicates: false,
        }
      )
      .select()
      .single();

    if (error) {
      console.error("Error upserting DSA progress:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ progress: data }, { status: 200 });
  } catch (error) {
    console.error("Unexpected error in POST /api/dsa-progress:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/dsa-progress
 * Update existing progress (toggle completion, update notes)
 */
export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const problemId = searchParams.get("problem_id");

    if (!problemId) {
      return NextResponse.json(
        { error: "Missing problem_id query parameter" },
        { status: 400 }
      );
    }

    const body: UpdateDSAProgressInput = await request.json();

    const { data, error } = await supabase
      .from("dsa_progress")
      .update({
        is_completed: body.is_completed,
        notes: body.notes,
      })
      .eq("user_id", user.id)
      .eq("problem_id", problemId)
      .select()
      .single();

    if (error) {
      console.error("Error updating DSA progress:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (error) {
    console.error("Unexpected error in PATCH /api/dsa-progress:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/dsa-progress
 * Delete progress for a specific problem
 */
export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const problemId = searchParams.get("problem_id");

    if (!problemId) {
      return NextResponse.json(
        { error: "Missing problem_id query parameter" },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from("dsa_progress")
      .delete()
      .eq("user_id", user.id)
      .eq("problem_id", problemId);

    if (error) {
      console.error("Error deleting DSA progress:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: "Progress deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Unexpected error in DELETE /api/dsa-progress:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
