"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import type { DSAConcept, DifficultyLevel } from "@/types/dsa-sheet";

interface DSASheetFiltersProps {
  concepts: DSAConcept[];
  selectedConcept: DSAConcept | "all";
  selectedDifficulty: DifficultyLevel | "all";
  conceptCounts: Record<string, { total: number; completed: number }>;
  onConceptChange: (concept: DSAConcept | "all") => void;
  onDifficultyChange: (difficulty: DifficultyLevel | "all") => void;
}

export function DSASheetFilters({
  concepts,
  selectedConcept,
  selectedDifficulty,
  conceptCounts,
  onConceptChange,
  onDifficultyChange,
}: DSASheetFiltersProps) {
  const difficulties: Array<DifficultyLevel | "all"> = ["all", "EASY", "MEDIUM", "HARD"];

  const getDifficultyColor = (difficulty: DifficultyLevel | "all") => {
    switch (difficulty) {
      case "EASY":
        return "bg-green-500/10 text-green-600 hover:bg-green-500/20 dark:text-green-400";
      case "MEDIUM":
        return "bg-yellow-500/10 text-yellow-600 hover:bg-yellow-500/20 dark:text-yellow-400";
      case "HARD":
        return "bg-red-500/10 text-red-600 hover:bg-red-500/20 dark:text-red-400";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-4">
      {/* Difficulty Filter */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium">Difficulty</h3>
        <div className="flex flex-wrap gap-2">
          {difficulties.map((difficulty) => (
            <Button
              key={difficulty}
              variant={selectedDifficulty === difficulty ? "default" : "outline"}
              size="sm"
              onClick={() => onDifficultyChange(difficulty)}
              className={selectedDifficulty === difficulty ? "" : getDifficultyColor(difficulty)}
            >
              {difficulty === "all" ? "All" : difficulty}
            </Button>
          ))}
        </div>
      </div>

      {/* Topic Filter */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium">Topics</h3>
        <ScrollArea className="w-full">
          <div className="flex gap-2 pb-2">
            <Button
              variant={selectedConcept === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => onConceptChange("all")}
              className="whitespace-nowrap"
            >
              All Topics
              <Badge variant="secondary" className="ml-2">
                {Object.values(conceptCounts).reduce((sum, c) => sum + c.total, 0)}
              </Badge>
            </Button>
            
            {concepts.map((concept) => {
              const count = conceptCounts[concept] || { total: 0, completed: 0 };
              const isSelected = selectedConcept === concept;
              
              return (
                <Button
                  key={concept}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => onConceptChange(concept)}
                  className="whitespace-nowrap"
                >
                  {concept}
                  <Badge 
                    variant={isSelected ? "secondary" : "outline"} 
                    className="ml-2"
                  >
                    {count.completed}/{count.total}
                  </Badge>
                </Button>
              );
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </div>
  );
}
