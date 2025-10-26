import { VisualizerStep } from "./visualizer";

/**
 * State of a tree node during visualization
 */
export type TreeNodeState = 
  | "default" 
  | "visiting" 
  | "visited" 
  | "found" 
  | "inserting"
  | "deleting"
  | "rotating"
  | "comparing";

/**
 * Tree node structure for visualization
 */
export interface TreeNode {
  id: string;
  value: number;
  x: number;
  y: number;
  state: TreeNodeState;
  left?: string; // ID of left child
  right?: string; // ID of right child
  parent?: string; // ID of parent node
  height?: number; // For AVL trees
  balanceFactor?: number; // For AVL trees
}

/**
 * Tree edge (connection between parent and child)
 */
export interface TreeEdge {
  from: string;
  to: string;
  type: "left" | "right";
  state?: "default" | "rotating" | "highlighted";
}

/**
 * Step in tree algorithm visualization
 */
export interface TreeStep extends VisualizerStep {
  nodes: TreeNode[];
  edges: TreeEdge[];
  root?: string; // ID of root node
  currentValue?: number; // Value being searched/inserted/deleted
  comparisonPath?: string[]; // Path of nodes compared during operation
  rotationType?: "left" | "right" | "left-right" | "right-left";
  arrayRepresentation?: Array<{
    value: number;
    index: number;
    state: TreeNodeState;
  }>;
}

/**
 * Binary Search Tree structure
 */
export interface BinarySearchTree {
  nodes: TreeNode[];
  edges: TreeEdge[];
  root?: string;
}

/**
 * Tree layout configuration
 */
export interface TreeLayoutConfig {
  width: number;
  height: number;
  horizontalSpacing: number;
  verticalSpacing: number;
  nodeRadius: number;
}
