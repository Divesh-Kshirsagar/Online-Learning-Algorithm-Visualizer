import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpDown, Search, Zap, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function ArrayVisualizersPage() {
  const algorithms = [
    {
      title: "Bubble Sort",
      description: "Simple comparison-based sorting algorithm",
      href: "/dashboard/visualizers/array/bubble-sort",
      icon: ArrowUpDown,
      complexity: "O(n²)",
      difficulty: "Beginner",
      implemented: true,
    },
    {
      title: "Quick Sort",
      description: "Efficient divide-and-conquer sorting algorithm",
      href: "/dashboard/visualizers/array/quick-sort",
      icon: Zap,
      complexity: "O(n log n)",
      difficulty: "Intermediate",
      implemented: false,
    },
    {
      title: "Merge Sort",
      description: "Stable divide-and-conquer sorting algorithm",
      href: "/dashboard/visualizers/array/merge-sort",
      icon: TrendingUp,
      complexity: "O(n log n)",
      difficulty: "Intermediate",
      implemented: false,
    },
    {
      title: "Binary Search",
      description: "Efficient search algorithm for sorted arrays",
      href: "/dashboard/visualizers/array/binary-search",
      icon: Search,
      complexity: "O(log n)",
      difficulty: "Beginner",
      implemented: false,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Array Visualizers</h2>
        <p className="text-muted-foreground">
          Explore sorting and searching algorithms with interactive visualizations
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {algorithms.map((algorithm) => {
          const Icon = algorithm.icon;
          
          if (!algorithm.implemented) {
            return (
              <Card key={algorithm.title} className="opacity-60">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {algorithm.title}
                          <span className="text-xs font-normal text-muted-foreground">(Coming Soon)</span>
                        </CardTitle>
                        <CardDescription>{algorithm.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Complexity: </span>
                      <span className="font-mono font-medium">{algorithm.complexity}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Level: </span>
                      <span className="font-medium">{algorithm.difficulty}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          }
          
          return (
            <Link key={algorithm.title} href={algorithm.href}>
              <Card className="transition-all hover:shadow-lg cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle>{algorithm.title}</CardTitle>
                        <CardDescription>{algorithm.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Complexity: </span>
                      <span className="font-mono font-medium">{algorithm.complexity}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Level: </span>
                      <span className="font-medium">{algorithm.difficulty}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
