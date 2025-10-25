import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Network, GitBranch, Route, Binary } from "lucide-react";
import Link from "next/link";

export default function GraphVisualizersPage() {
  const algorithms = [
    {
      title: "Breadth-First Search (BFS)",
      description: "Level-by-level graph traversal using a queue",
      href: "/dashboard/visualizers/graph/bfs",
      icon: Network,
      complexity: "O(V + E)",
      difficulty: "Beginner",
      implemented: true,
    },
    {
      title: "Depth-First Search (DFS)",
      description: "Deep exploration using a stack or recursion",
      href: "/dashboard/visualizers/graph/dfs",
      icon: GitBranch,
      complexity: "O(V + E)",
      difficulty: "Beginner",
      implemented: false,
    },
    {
      title: "Dijkstra's Algorithm",
      description: "Shortest path in weighted graphs",
      href: "/dashboard/visualizers/graph/dijkstra",
      icon: Route,
      complexity: "O((V + E) log V)",
      difficulty: "Intermediate",
      implemented: false,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Graph Visualizers</h2>
        <p className="text-muted-foreground">
          Explore graph traversal and pathfinding algorithms with interactive visualizations
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {algorithms.map((algorithm) => {
          const Icon = algorithm.icon;
          
          if (!algorithm.implemented) {
            return (
              <Card key={algorithm.title} className="opacity-60">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded-lg">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{algorithm.title}</CardTitle>
                      <CardDescription>{algorithm.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>Complexity: {algorithm.complexity}</span>
                      <span>•</span>
                      <span>{algorithm.difficulty}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">Coming Soon</span>
                  </div>
                </CardContent>
              </Card>
            );
          }

          return (
            <Link key={algorithm.title} href={algorithm.href}>
              <Card className="hover:border-primary transition-colors cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{algorithm.title}</CardTitle>
                      <CardDescription>{algorithm.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>Complexity: {algorithm.complexity}</span>
                      <span>•</span>
                      <span>{algorithm.difficulty}</span>
                    </div>
                    <span className="text-sm text-primary font-medium">View →</span>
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
