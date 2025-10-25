import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Grid3x3, Network, Workflow, Binary, Table2 } from "lucide-react";
import Link from "next/link";

export default function VisualizersPage() {
  const categories = [
    {
      title: "Array Visualizers",
      description: "Sorting and searching algorithms",
      icon: Grid3x3,
      href: "/dashboard/visualizers/array",
      count: 4,
    },
    {
      title: "Graph Visualizers",
      description: "Graph traversal and pathfinding",
      icon: Network,
      href: "/dashboard/visualizers/graph",
      count: 4,
    },
    {
      title: "Tree Visualizers",
      description: "Binary trees and heaps",
      icon: Workflow,
      href: "/dashboard/visualizers/tree",
      count: 3,
    },
    {
      title: "Maze Visualizers",
      description: "Maze generation algorithms",
      icon: Binary,
      href: "/dashboard/visualizers/maze",
      count: 2,
    },
    {
      title: "Table Visualizers",
      description: "Hash tables and collision resolution",
      icon: Table2,
      href: "/dashboard/visualizers/table",
      count: 2,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Data Structure Visualizers</h2>
        <p className="text-muted-foreground">
          Explore interactive visualizations to understand how algorithms work
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Link key={category.title} href={category.href}>
              <Card className="transition-all hover:shadow-lg cursor-pointer">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle>{category.title}</CardTitle>
                      <CardDescription>{category.count} algorithms</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
