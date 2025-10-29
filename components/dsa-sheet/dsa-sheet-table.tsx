"use client";

import { DSAProblemRow } from "./dsa-problem-row";
import type { DSAProblemWithProgress } from "@/types/dsa-sheet";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";

interface DSASheetTableProps {
  problems: DSAProblemWithProgress[];
  onToggleComplete: (problemId: string, isCompleted: boolean) => void;
  onUpdateNotes: (problemId: string, notes: string) => void;
}

export function DSASheetTable({
  problems,
  onToggleComplete,
  onUpdateNotes,
}: DSASheetTableProps) {
  if (problems.length === 0) {
    return (
      <Alert>
        <InfoIcon className="h-4 w-4" />
        <AlertDescription>
          No problems found matching your filters. Try adjusting your search or filter criteria.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{problems.length} problems</span>
        <span className="hidden sm:inline">
          Click checkbox to mark complete, note icon to add notes
        </span>
      </div>

      <div className="space-y-2">
        {problems.map((problem) => (
          <DSAProblemRow
            key={problem.id}
            problem={problem}
            onToggleComplete={onToggleComplete}
            onUpdateNotes={onUpdateNotes}
          />
        ))}
      </div>
    </div>
  );
}
