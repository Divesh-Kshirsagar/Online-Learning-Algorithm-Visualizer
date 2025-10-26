"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TreePine, ArrowRightLeft, Route, Layers } from "lucide-react";
import Link from "next/link";

export default function TreeVisualizersPage() {
  const algorithms = [
    {
      title: "Binary Search Tree",
      description: "Insert, search, and delete in BST",
      href: "/dashboard/visualizers/tree/bst",
      icon: TreePine,
      complexity: "O(log n) average",
      difficulty: "Beginner",
      implemented: true,
    },
    {
      title: "Tree Traversals",
      description: "In-order, pre-order, post-order, level-order",
      href: "/dashboard/visualizers/tree/traversals",
      icon: Route,
      complexity: "O(n)",
      difficulty: "Beginner",
      implemented: true,
    },
    {
      title: "AVL Tree",
      description: "Self-balancing BST with rotations",
      href: "/dashboard/visualizers/tree/avl",
      icon: ArrowRightLeft,
      complexity: "O(log n)",
      difficulty: "Advanced",
      implemented: true,
    },
    {
      title: "Binary Heap",
      description: "Min/Max heap with insert and extract operations",
      href: "/dashboard/visualizers/tree/heap",
      icon: Layers,
      complexity: "O(log n)",
      difficulty: "Intermediate",
      implemented: true,
    },
  ];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Tree Visualizers</h1>
        <p className="text-muted-foreground">
          Explore tree data structures and algorithms with interactive visualizations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {algorithms.map((algo) => {
          const Icon = algo.icon;
          return (
            <Card key={algo.href} className="relative">
              {!algo.implemented && (
                <div className="absolute top-3 right-3">
                  <span className="text-xs bg-amber-500/10 text-amber-500 px-2 py-1 rounded">
                    Coming Soon
                  </span>
                </div>
              )}
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{algo.title}</CardTitle>
                  </div>
                </div>
                <CardDescription>{algo.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Complexity:</span>
                  <code className="bg-muted px-2 py-1 rounded text-xs">
                    {algo.complexity}
                  </code>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Difficulty:</span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    algo.difficulty === "Beginner" ? "bg-green-500/10 text-green-500" :
                    algo.difficulty === "Intermediate" ? "bg-blue-500/10 text-blue-500" :
                    "bg-red-500/10 text-red-500"
                  }`}>
                    {algo.difficulty}
                  </span>
                </div>
                <Button
                  asChild
                  className="w-full"
                  disabled={!algo.implemented}
                >
                  <Link href={algo.implemented ? algo.href : "#"}>
                    {algo.implemented ? "Start Learning" : "Coming Soon"}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>About Tree Data Structures</CardTitle>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
          <p>
            Trees are hierarchical data structures consisting of nodes connected by edges.
            Each tree has a root node, and every node can have child nodes forming subtrees.
          </p>
          <h3>Key Concepts</h3>
          <ul>
            <li><strong>Binary Tree:</strong> Each node has at most two children (left and right)</li>
            <li><strong>Binary Search Tree:</strong> Left subtree values &lt; node &lt; right subtree values</li>
            <li><strong>Balanced Tree:</strong> Height difference between subtrees is minimized</li>
            <li><strong>Tree Traversal:</strong> Visiting all nodes in a specific order</li>
          </ul>
          <h3>Common Operations</h3>
          <ul>
            <li><strong>Insert:</strong> Add a new value while maintaining tree properties</li>
            <li><strong>Search:</strong> Find a specific value by traversing the tree</li>
            <li><strong>Delete:</strong> Remove a value and restructure the tree</li>
            <li><strong>Traverse:</strong> Visit all nodes in pre-order, in-order, post-order, or level-order</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
