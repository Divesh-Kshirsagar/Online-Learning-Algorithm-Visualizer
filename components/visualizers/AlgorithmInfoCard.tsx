"use client";

import { AlgorithmMetadata } from "@/types/algorithm-metadata";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Clock, Cpu, BookOpen, Lightbulb, Zap } from "lucide-react";

interface AlgorithmInfoCardProps {
  metadata: AlgorithmMetadata;
  /** Which sections to show. Defaults to all. */
  sections?: ("complexity" | "characteristics" | "useCases" | "howItWorks")[];
  /** Default expanded accordion items */
  defaultExpanded?: string[];
  className?: string;
}

/**
 * AlgorithmInfoCard
 *
 * Displays algorithm metadata in a clean card format.
 * Used across all visualizer pages for consistent information display.
 *
 * TODO: Add "Related Algorithms" section using registry
 * TODO: Add prerequisite algorithms for learning paths
 */
export function AlgorithmInfoCard({
  metadata,
  sections = ["complexity", "characteristics", "useCases", "howItWorks"],
  defaultExpanded = ["complexity"],
  className,
}: AlgorithmInfoCardProps) {
  const difficultyColors: Record<string, string> = {
    beginner: "bg-green-500/20 text-green-400 border-green-500/30",
    intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    advanced: "bg-red-500/20 text-red-400 border-red-500/30",
  };

  const categoryLabels: Record<string, string> = {
    sorting: "Sorting",
    searching: "Searching",
    graph: "Graph",
    tree: "Tree",
    "dynamic-programming": "Dynamic Programming",
    maze: "Maze",
    "hash-table": "Hash Table",
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle className="text-lg">{metadata.name}</CardTitle>
            <CardDescription className="mt-1">
              {metadata.description}
            </CardDescription>
          </div>
          <div className="flex flex-col gap-1.5 items-end shrink-0">
            <Badge variant="outline" className="text-xs">
              {categoryLabels[metadata.category] || metadata.category}
            </Badge>
            <Badge
              variant="outline"
              className={`text-xs ${difficultyColors[metadata.difficulty]}`}
            >
              {metadata.difficulty}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <Accordion type="multiple" defaultValue={defaultExpanded}>
          {/* Time & Space Complexity */}
          {sections.includes("complexity") && (
            <AccordionItem value="complexity">
              <AccordionTrigger className="py-2 text-sm">
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  Complexity
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2 text-sm">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2 rounded bg-muted/50">
                      <p className="text-xs text-muted-foreground">Best</p>
                      <p className="font-mono text-xs">
                        {metadata.complexity.time.best}
                      </p>
                    </div>
                    <div className="p-2 rounded bg-muted/50">
                      <p className="text-xs text-muted-foreground">Average</p>
                      <p className="font-mono text-xs">
                        {metadata.complexity.time.average}
                      </p>
                    </div>
                    <div className="p-2 rounded bg-muted/50">
                      <p className="text-xs text-muted-foreground">Worst</p>
                      <p className="font-mono text-xs">
                        {metadata.complexity.time.worst}
                      </p>
                    </div>
                  </div>
                  <div className="p-2 rounded bg-muted/50">
                    <p className="text-xs text-muted-foreground">Space</p>
                    <p className="font-mono text-xs">
                      {metadata.complexity.space}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Characteristics */}
          {sections.includes("characteristics") && (
            <AccordionItem value="characteristics">
              <AccordionTrigger className="py-2 text-sm">
                <span className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-muted-foreground" />
                  Key Characteristics
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {metadata.characteristics.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Use Cases */}
          {sections.includes("useCases") && (
            <AccordionItem value="useCases">
              <AccordionTrigger className="py-2 text-sm">
                <span className="flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-muted-foreground" />
                  Real-World Use Cases
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {metadata.useCases.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* How It Works */}
          {sections.includes("howItWorks") && (
            <AccordionItem value="howItWorks" className="border-b-0">
              <AccordionTrigger className="py-2 text-sm">
                <span className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-muted-foreground" />
                  How It Works
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ol className="space-y-1 text-sm text-muted-foreground">
                  {metadata.howItWorks.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono text-xs text-primary shrink-0">
                        {i + 1}.
                      </span>
                      <span className="font-mono text-xs">{step}</span>
                    </li>
                  ))}
                </ol>
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>
      </CardContent>
    </Card>
  );
}
