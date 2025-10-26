import Link from "next/link";
import { Grid3x3, Network, Workflow, Calculator, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const categories = [
  {
    title: "Array Algorithms",
    description: "Sorting and searching algorithms visualized step-by-step",
    icon: Grid3x3,
    href: "/dashboard/visualizers/array",
    count: 4,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-950",
  },
  {
    title: "Graph Algorithms",
    description: "BFS, DFS, Dijkstra's and pathfinding algorithms",
    icon: Network,
    href: "/dashboard/visualizers/graph",
    count: 4,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-100 dark:bg-green-950",
  },
  {
    title: "Tree Algorithms",
    description: "Binary trees, BST, AVL trees, and heap operations",
    icon: Workflow,
    href: "/dashboard/visualizers/tree",
    count: 5,
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-100 dark:bg-purple-950",
  },
  {
    title: "Dynamic Programming",
    description: "Visualize memoization and tabulation strategies",
    icon: Calculator,
    href: "/dashboard/visualizers/dp",
    count: 2,
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-950",
  },
];

export function AlgorithmCategories() {
  return (
    <section className="bg-muted/50 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Explore Algorithm Categories
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose from a variety of data structures and algorithms to start visualizing
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {categories.map((category) => (
            <Card
              key={category.title}
              className="group relative overflow-hidden border-2 transition-all hover:border-primary/50 hover:shadow-lg"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className={`rounded-lg p-3 ${category.bgColor}`}>
                    <category.icon className={`h-8 w-8 ${category.color}`} />
                  </div>
                  <Badge variant="secondary">{category.count} algorithms</Badge>
                </div>
                <CardTitle className="mt-4">{category.title}</CardTitle>
                <CardDescription className="text-base">{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="ghost" className="w-full justify-between group-hover:bg-primary/10">
                  <Link href={category.href}>
                    Explore
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/dashboard/visualizers">View All Visualizers</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
