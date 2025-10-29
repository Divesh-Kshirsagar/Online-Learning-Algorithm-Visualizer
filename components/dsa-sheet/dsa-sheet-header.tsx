"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";

interface DSASheetHeaderProps {
  totalProblems: number;
  completedProblems: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function DSASheetHeader({
  totalProblems,
  completedProblems,
  searchQuery,
  onSearchChange,
}: DSASheetHeaderProps) {
  const completionPercentage = totalProblems > 0 
    ? Math.round((completedProblems / totalProblems) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      {/* Title and Stats */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">DSA Sheet</h1>
          <p className="text-muted-foreground mt-1">
            Master 310+ curated problems across all topics
          </p>
        </div>

        {/* Progress Card */}
        <Card className="md:w-80">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Your Progress</span>
                <span className="font-semibold">
                  {completedProblems} / {totalProblems}
                </span>
              </div>
              <Progress value={completionPercentage} className="h-2" />
              <div className="text-right text-xs text-muted-foreground">
                {completionPercentage}% Complete
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search problems... (e.g., 'Two Sum', 'Binary Search')"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>
    </div>
  );
}
