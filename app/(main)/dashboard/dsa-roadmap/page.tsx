"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, ArrowRight, BookOpen, Target, TrendingUp } from "lucide-react";
import Link from "next/link";

interface RoadmapPhase {
  id: number;
  title: string;
  description: string;
  topics: string[];
  estimatedWeeks: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  prerequisites?: number[];
}

const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 1,
    title: "Foundation - Arrays & Strings",
    description: "Master the fundamentals with linear data structures. Learn essential techniques like two pointers, sliding window, and prefix sums.",
    topics: ["Arrays", "Hash Table", "Two Pointers", "Sliding Window", "Prefix Sum"],
    estimatedWeeks: 2,
    difficulty: "Beginner",
  },
  {
    id: 2,
    title: "Searching & Sorting",
    description: "Build strong algorithmic thinking with binary search variants and sorting algorithms. Essential for optimization.",
    topics: ["Binary Search", "Sorting Algorithms", "Search Space Reduction"],
    estimatedWeeks: 2,
    difficulty: "Beginner",
    prerequisites: [1],
  },
  {
    id: 3,
    title: "Linked Lists & Stacks/Queues",
    description: "Understand pointer manipulation and LIFO/FIFO operations. Critical for system design and advanced structures.",
    topics: ["Linked List", "Stack", "Queue", "Deque"],
    estimatedWeeks: 1,
    difficulty: "Beginner",
    prerequisites: [1],
  },
  {
    id: 4,
    title: "Recursion & Backtracking",
    description: "Develop problem decomposition skills. Learn to solve combinatorial problems and constraint satisfaction.",
    topics: ["Backtracking", "Recursion", "Combinations", "Permutations"],
    estimatedWeeks: 2,
    difficulty: "Intermediate",
    prerequisites: [1, 2],
  },
  {
    id: 5,
    title: "Binary Trees & BST",
    description: "Master hierarchical structures. Learn traversals, BST properties, and tree manipulation techniques.",
    topics: ["Binary Tree", "BST", "Tree Traversals", "Lowest Common Ancestor"],
    estimatedWeeks: 2,
    difficulty: "Intermediate",
    prerequisites: [3, 4],
  },
  {
    id: 6,
    title: "Heaps & Priority Queues",
    description: "Optimize selection and scheduling problems. Essential for many greedy algorithms and graph problems.",
    topics: ["Heap", "Priority Queue", "Top K Problems", "Merge K Sorted"],
    estimatedWeeks: 1,
    difficulty: "Intermediate",
    prerequisites: [5],
  },
  {
    id: 7,
    title: "Graph Fundamentals",
    description: "Learn graph representations and basic traversals. Foundation for complex network and path-finding problems.",
    topics: ["Graph", "BFS", "DFS", "Adjacency List/Matrix", "Connected Components"],
    estimatedWeeks: 2,
    difficulty: "Intermediate",
    prerequisites: [3, 5],
  },
  {
    id: 8,
    title: "Advanced Graph Algorithms",
    description: "Master shortest paths, minimum spanning trees, and topological sorting. Real-world network optimization.",
    topics: ["Dijkstra", "Union Find", "Topological Sort", "Minimum Spanning Tree"],
    estimatedWeeks: 2,
    difficulty: "Advanced",
    prerequisites: [7],
  },
  {
    id: 9,
    title: "Dynamic Programming",
    description: "The most challenging yet rewarding topic. Break down complex problems into overlapping subproblems.",
    topics: ["DP", "Memoization", "Tabulation", "State Machine DP", "DP on Grids"],
    estimatedWeeks: 3,
    difficulty: "Advanced",
    prerequisites: [4, 5, 7],
  },
  {
    id: 10,
    title: "Greedy Algorithms & Intervals",
    description: "Make locally optimal choices. Master interval scheduling, merging, and optimization problems.",
    topics: ["Greedy", "Intervals", "Activity Selection", "Job Scheduling"],
    estimatedWeeks: 1,
    difficulty: "Advanced",
    prerequisites: [6, 8],
  },
  {
    id: 11,
    title: "Advanced Topics",
    description: "Specialized algorithms for specific problem types. Bitwise tricks, tries, and segment trees.",
    topics: ["Bit Manipulation", "Trie", "Segment Tree", "Binary Indexed Tree"],
    estimatedWeeks: 2,
    difficulty: "Advanced",
    prerequisites: [5, 9],
  },
];

export default function DSARoadmapPage() {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-500/10 text-green-600 border-green-200 dark:border-green-800 dark:text-green-400";
      case "Intermediate":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-200 dark:border-yellow-800 dark:text-yellow-400";
      case "Advanced":
        return "bg-red-500/10 text-red-600 border-red-200 dark:border-red-800 dark:text-red-400";
      default:
        return "";
    }
  };

  return (
    <div className="container mx-auto space-y-8 py-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">DSA Learning Roadmap</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              A structured 20-week learning path to master Data Structures and Algorithms.
              Follow this roadmap to build strong foundations before tackling complex problems.
            </p>
          </div>
          <Button asChild>
            <Link href="/dashboard/dsa-sheet">
              <BookOpen className="mr-2 h-4 w-4" />
              View DSA Sheet
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Duration</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">20 Weeks</div>
              <p className="text-xs text-muted-foreground">Approximately 5 months</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Learning Phases</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">11 Phases</div>
              <p className="text-xs text-muted-foreground">From beginner to advanced</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Problems</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">310+</div>
              <p className="text-xs text-muted-foreground">Curated practice problems</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Roadmap Timeline */}
      <div className="space-y-6">
        {ROADMAP_PHASES.map((phase, index) => {
          const isFirst = index === 0;
          const isLast = index === ROADMAP_PHASES.length - 1;

          return (
            <div key={phase.id} className="relative">
              {/* Connection Line */}
              {!isLast && (
                <div className="absolute left-6 top-24 h-full w-0.5 bg-border" />
              )}

              {/* Phase Card */}
              <Card className="relative">
                <div className="absolute -left-2 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-background bg-muted">
                  <span className="text-sm font-bold">{phase.id}</span>
                </div>

                <CardHeader className="pl-14">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-xl">{phase.title}</CardTitle>
                      <CardDescription>{phase.description}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2 sm:items-end">
                      <Badge variant="outline" className={getDifficultyColor(phase.difficulty)}>
                        {phase.difficulty}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {phase.estimatedWeeks} {phase.estimatedWeeks === 1 ? "week" : "weeks"}
                      </span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pl-14 space-y-4">
                  {/* Prerequisites */}
                  {phase.prerequisites && phase.prerequisites.length > 0 && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ArrowRight className="h-4 w-4" />
                      <span>
                        Prerequisites: Phase {phase.prerequisites.join(", Phase ")}
                      </span>
                    </div>
                  )}

                  {/* Topics */}
                  <div className="flex flex-wrap gap-2">
                    {phase.topics.map((topic) => (
                      <Badge key={topic} variant="secondary">
                        {topic}
                      </Badge>
                    ))}
                  </div>

                  {/* CTA */}
                  {isFirst && (
                    <div className="pt-2">
                      <Button asChild size="sm">
                        <Link href="/dashboard/dsa-sheet">
                          Start Learning
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>

      {/* Tips Section */}
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Learning Tips
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <ul className="space-y-2 list-disc list-inside">
            <li><strong>Don't skip phases:</strong> Each phase builds on previous concepts. Rushing leads to gaps.</li>
            <li><strong>Practice consistently:</strong> Solve 5-10 problems daily rather than 50 in one day.</li>
            <li><strong>Understand, don't memorize:</strong> Focus on problem-solving patterns, not solutions.</li>
            <li><strong>Use the notes feature:</strong> Document your approach and learnings for each problem.</li>
            <li><strong>Review regularly:</strong> Revisit completed problems after 1 week, 1 month, and 3 months.</li>
            <li><strong>Time yourself:</strong> Practice under timed conditions to prepare for interviews.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
