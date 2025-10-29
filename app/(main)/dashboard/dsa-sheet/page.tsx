"use client";

import { useState, useEffect, useMemo } from "react";
import { DSASheetHeader } from "@/components/dsa-sheet/dsa-sheet-header";
import { DSASheetFilters } from "@/components/dsa-sheet/dsa-sheet-filters";
import { DSASheetTable } from "@/components/dsa-sheet/dsa-sheet-table";
import { DSA_PROBLEMS, getAllConcepts } from "@/data/dsa-sheet-data";
import type { DSAProblemWithProgress, DSAConcept, DifficultyLevel, DSAProgress } from "@/types/dsa-sheet";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export default function DSASheetPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userProgress, setUserProgress] = useState<DSAProgress[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedConcept, setSelectedConcept] = useState<DSAConcept | "all">("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | "all">("all");

  // Fetch user progress on mount
  useEffect(() => {
    const fetchProgress = async () => {
      try {
        setIsLoading(true);
        const supabase = createClient();

        // Check auth
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          router.push("/auth/login");
          return;
        }

        // Fetch progress
        const response = await fetch("/api/dsa-progress");
        if (!response.ok) {
          throw new Error("Failed to fetch progress");
        }

        const data = await response.json();
        // Filter out any undefined or invalid entries
        const validProgress = (data.progress || []).filter((p: DSAProgress) => p && p.problem_id);
        setUserProgress(validProgress);
      } catch (err) {
        console.error("Error fetching progress:", err);
        setError(err instanceof Error ? err.message : "Failed to load progress");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProgress();
  }, [router]);

  // Merge problems with progress
  const problemsWithProgress: DSAProblemWithProgress[] = useMemo(() => {
    return DSA_PROBLEMS.map((problem) => {
      const progress = userProgress.find((p) => p && p.problem_id === problem.id);
      return {
        ...problem,
        is_completed: progress?.is_completed || false,
        notes: progress?.notes || null,
        completed_at: progress?.completed_at || null,
        progress_id: progress?.id || null,
      };
    });
  }, [userProgress]);

  // Filter and search
  const filteredProblems = useMemo(() => {
    let filtered = problemsWithProgress;

    // Filter by concept
    if (selectedConcept !== "all") {
      filtered = filtered.filter((p) => p.concept === selectedConcept);
    }

    // Filter by difficulty
    if (selectedDifficulty !== "all") {
      filtered = filtered.filter((p) => p.difficulty === selectedDifficulty);
    }

    // Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((p) =>
        p.problem.toLowerCase().includes(query) ||
        p.concept.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [problemsWithProgress, selectedConcept, selectedDifficulty, searchQuery]);

  // Calculate concept counts
  const conceptCounts = useMemo(() => {
    const counts: Record<string, { total: number; completed: number }> = {};
    
    getAllConcepts().forEach((concept) => {
      const conceptProblems = problemsWithProgress.filter((p) => p.concept === concept);
      counts[concept] = {
        total: conceptProblems.length,
        completed: conceptProblems.filter((p) => p.is_completed).length,
      };
    });

    return counts;
  }, [problemsWithProgress]);

  // Toggle completion
  const handleToggleComplete = async (problemId: string, isCompleted: boolean) => {
    // Optimistic update
    setUserProgress((prev) => {
      const existing = prev.find((p) => p && p.problem_id === problemId);
      if (existing) {
        return prev.map((p) =>
          p && p.problem_id === problemId
            ? { ...p, is_completed: isCompleted, completed_at: isCompleted ? new Date().toISOString() : null }
            : p
        );
      } else {
        const problem = DSA_PROBLEMS.find((p) => p.id === problemId);
        if (!problem) return prev;

        const newProgress: DSAProgress = {
          id: crypto.randomUUID(),
          user_id: "",
          problem_id: problemId,
          problem_name: problem.problem,
          concept: problem.concept,
          is_completed: isCompleted,
          notes: null,
          completed_at: isCompleted ? new Date().toISOString() : null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        return [...prev, newProgress];
      }
    });

    // API call
    try {
      const problem = DSA_PROBLEMS.find((p) => p.id === problemId);
      if (!problem) return;

      const response = await fetch("/api/dsa-progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problem_id: problemId,
          problem_name: problem.problem,
          concept: problem.concept,
          is_completed: isCompleted,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update progress");
      }

      const data = await response.json();
      
      // Update with server response - replace or add the progress
      setUserProgress((prev) => {
        const existingIndex = prev.findIndex((p) => p && p.problem_id === problemId);
        if (existingIndex >= 0) {
          // Replace existing
          const updated = [...prev];
          updated[existingIndex] = data.progress;
          return updated;
        } else {
          // Add new
          return [...prev, data.progress];
        }
      });
    } catch (err) {
      console.error("Error toggling completion:", err);
      // Revert optimistic update
      setUserProgress((prev) =>
        prev.map((p) =>
          p && p.problem_id === problemId
            ? { ...p, is_completed: !isCompleted, completed_at: !isCompleted ? new Date().toISOString() : null }
            : p
        )
      );
    }
  };

  // Update notes
  const handleUpdateNotes = async (problemId: string, notes: string) => {
    // Optimistic update
    setUserProgress((prev) =>
      prev.map((p) =>
        p && p.problem_id === problemId ? { ...p, notes } : p
      )
    );

    try {
      const response = await fetch(`/api/dsa-progress?problem_id=${problemId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });

      if (!response.ok) {
        throw new Error("Failed to update notes");
      }
    } catch (err) {
      console.error("Error updating notes:", err);
      // Could revert here, but notes are less critical
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto space-y-8 py-8">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </div>
    );
  }

  const totalProblems = DSA_PROBLEMS.length;
  const completedProblems = problemsWithProgress.filter((p) => p.is_completed).length;

  return (
    <div className="container mx-auto space-y-8 py-8">
      <DSASheetHeader
        totalProblems={totalProblems}
        completedProblems={completedProblems}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <DSASheetFilters
        concepts={getAllConcepts()}
        selectedConcept={selectedConcept}
        selectedDifficulty={selectedDifficulty}
        conceptCounts={conceptCounts}
        onConceptChange={setSelectedConcept}
        onDifficultyChange={setSelectedDifficulty}
      />

      <DSASheetTable
        problems={filteredProblems}
        onToggleComplete={handleToggleComplete}
        onUpdateNotes={handleUpdateNotes}
      />
    </div>
  );
}
