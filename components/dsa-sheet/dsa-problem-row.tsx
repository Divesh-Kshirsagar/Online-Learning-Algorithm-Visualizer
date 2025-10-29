"use client";

import { useState } from "react";
import { ExternalLink, StickyNote, Check } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import type { DSAProblemWithProgress, DifficultyLevel } from "@/types/dsa-sheet";

interface DSAProblemRowProps {
  problem: DSAProblemWithProgress;
  onToggleComplete: (problemId: string, isCompleted: boolean) => void;
  onUpdateNotes: (problemId: string, notes: string) => void;
}

export function DSAProblemRow({
  problem,
  onToggleComplete,
  onUpdateNotes,
}: DSAProblemRowProps) {
  const [notes, setNotes] = useState(problem.notes || "");
  const [isNotesOpen, setIsNotesOpen] = useState(false);

  const getDifficultyColor = (difficulty: DifficultyLevel) => {
    switch (difficulty) {
      case "EASY":
        return "bg-green-500/10 text-green-600 border-green-200 dark:border-green-800 dark:text-green-400";
      case "MEDIUM":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-200 dark:border-yellow-800 dark:text-yellow-400";
      case "HARD":
        return "bg-red-500/10 text-red-600 border-red-200 dark:border-red-800 dark:text-red-400";
    }
  };

  const handleSaveNotes = () => {
    onUpdateNotes(problem.id, notes);
    setIsNotesOpen(false);
  };

  return (
    <div
      className={`group flex items-center gap-4 rounded-lg border p-4 transition-all hover:bg-accent/50 ${
        problem.is_completed ? "bg-muted/30" : ""
      }`}
    >
      {/* Checkbox */}
      <Checkbox
        checked={problem.is_completed}
        onCheckedChange={(checked) =>
          onToggleComplete(problem.id, checked as boolean)
        }
        className="h-5 w-5"
      />

      {/* Problem Info */}
      <div className="flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <h3
            className={`font-medium ${
              problem.is_completed ? "line-through text-muted-foreground" : ""
            }`}
          >
            {problem.problem}
          </h3>
          {problem.is_completed && (
            <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
          )}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Badge variant="outline" className="text-xs">
            {problem.concept}
          </Badge>
          <Badge variant="outline" className={`text-xs ${getDifficultyColor(problem.difficulty)}`}>
            {problem.difficulty}
          </Badge>
          <span className="text-xs">{problem.platform}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Notes Button */}
        <Dialog open={isNotesOpen} onOpenChange={setIsNotesOpen}>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className={problem.notes ? "text-primary" : ""}
            >
              <StickyNote className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Notes for {problem.problem}</DialogTitle>
              <DialogDescription>
                Add your personal notes, approaches, or insights for this problem.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Enter your notes here..."
                className="min-h-[150px] bg-background border-input"
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsNotesOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveNotes}>Save Notes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Problem Link */}
        <Button variant="ghost" size="sm" asChild>
          <a
            href={problem.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </div>
  );
}
