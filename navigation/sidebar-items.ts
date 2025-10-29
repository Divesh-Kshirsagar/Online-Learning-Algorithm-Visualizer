import {
  LayoutDashboard,
  BookOpen,
  Network,
  Grid3x3,
  Workflow,
  Table2,
  Binary,
  Calculator,
  CheckSquare,
  Map,
  type LucideIcon,
} from "lucide-react";

export interface NavSubItem {
  title: string;
  url: string;
  icon?: LucideIcon;
  isActive?: boolean;
  items?: NavSubItem[];
  isComingSoon?: boolean;
}

export interface NavMainItem {
  title: string;
  url: string;
  icon: LucideIcon;
  isActive?: boolean;
  items?: NavSubItem[];
  isComingSoon?: boolean;
}

export interface NavGroup {
  id: number;
  label?: string;
  items: NavMainItem[];
}

export const sidebarItems: NavGroup[] = [
  {
    id: 1,
    label: "Main",
    items: [
      {
        title: "Dashboard",
        url: "/dashboard/visualizers",
        icon: LayoutDashboard,
      },
      {
        title: "DSA Sheet",
        url: "/dashboard/dsa-sheet",
        icon: CheckSquare,
      },
      {
        title: "DSA Roadmap",
        url: "/dashboard/dsa-roadmap",
        icon: Map,
      },
    ],
  },
  {
    id: 2,
    label: "Data Structures",
    items: [
      {
        title: "Array Visualizers",
        url: "/dashboard/visualizers/array",
        icon: Grid3x3,
        items: [
          {
            title: "Bubble Sort",
            url: "/dashboard/visualizers/array/bubble-sort",
          },
          {
            title: "Quick Sort",
            url: "/dashboard/visualizers/array/quick-sort",
          },
          {
            title: "Merge Sort",
            url: "/dashboard/visualizers/array/merge-sort",
          },
          {
            title: "Binary Search",
            url: "/dashboard/visualizers/array/binary-search",
          },
        ],
      },
      {
        title: "Graph Visualizers",
        url: "/dashboard/visualizers/graph",
        icon: Network,
        items: [
          {
            title: "BFS",
            url: "/dashboard/visualizers/graph/bfs",
          },
          {
            title: "DFS",
            url: "/dashboard/visualizers/graph/dfs",
          },
          {
            title: "Dijkstra",
            url: "/dashboard/visualizers/graph/dijkstra",
          },
          {
            title: "A* Pathfinding",
            url: "/dashboard/visualizers/graph/astar",
          },
        ],
      },
      {
        title: "Tree Visualizers",
        url: "/dashboard/visualizers/tree",
        icon: Workflow,
        items: [
          {
            title: "Binary Search Tree",
            url: "/dashboard/visualizers/tree/bst",
          },
          {
            title: "AVL Tree",
            url: "/dashboard/visualizers/tree/avl",
          },
          {
            title: "Heap",
            url: "/dashboard/visualizers/tree/heap",
          },
        ],
      },
      {
        title: "Maze Visualizers",
        url: "/dashboard/visualizers/maze",
        icon: Binary,
        items: [
          {
            title: "Recursive Backtracker",
            url: "/dashboard/visualizers/maze/recursive-backtracker",
          },
          {
            title: "Prim's Algorithm",
            url: "/dashboard/visualizers/maze/prims",
          },
        ],
      },
      {
        title: "Table Visualizers",
        url: "/dashboard/visualizers/table",
        icon: Table2,
        items: [
          {
            title: "Hash Table",
            url: "/dashboard/visualizers/table/hash-table",
          },
          {
            title: "Collision Resolution",
            url: "/dashboard/visualizers/table/collision",
          },
        ],
      },
      {
        title: "Dynamic Programming",
        url: "/dashboard/visualizers/dp",
        icon: Calculator,
        items: [
          {
            title: "Fibonacci Sequence",
            url: "/dashboard/visualizers/dp/fibonacci",
          },
          {
            title: "Climbing Stairs",
            url: "/dashboard/visualizers/dp/climbing-stairs",
            // isComingSoon: true,
          },
          {
            title: "0/1 Knapsack",
            url: "/dashboard/visualizers/dp/knapsack",
            // isComingSoon: true,
          },
          {
            title: "Longest Common Subsequence",
            url: "/dashboard/visualizers/dp/lcs",
            // isComingSoon: true,
          },
          {
            title: "Edit Distance",
            url: "/dashboard/visualizers/dp/edit-distance",
            // isComingSoon: true,
          },
          {
            title: "Coin Change",
            url: "/dashboard/visualizers/dp/coin-change",
            // isComingSoon: true,
          },
        ],
      },
    ],
  },
  {
    id: 3,
    label: "Resources",
    items: [
      {
        title: "Blogs",
        url: "/dashboard/blogs",
        icon: BookOpen,
        items: [
          {
            title: "All Blogs",
            url: "/dashboard/blogs",
          },
          {
            title: "My Blogs",
            url: "/dashboard/blogs/my-blogs",
          },
          {
            title: "Create Blog",
            url: "/dashboard/blogs/new",
          },
          {
            title: "Manage Blogs",
            url: "/dashboard/blogs/manage",
            // Note: This link is only visible to admin users
            // Admin check is handled in the sidebar component
          },
        ],
      },
    ],
  },
];
