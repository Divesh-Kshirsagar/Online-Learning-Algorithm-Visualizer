// Base types for all visualizers

export type PlaybackState = "idle" | "playing" | "paused" | "finished";

export interface VisualizerStep {
  timestamp: number;
  description: string;
}

// Array Visualizer Types
export interface ArrayElement {
  value: number;
  index: number;
  state: "default" | "comparing" | "swapping" | "sorted" | "pivot" | "current";
}

export interface ArrayStep extends VisualizerStep {
  array: number[];
  comparing?: number[];
  swapping?: number[];
  sorted?: number[];
  pivot?: number;
  current?: number;
  left?: number;
  right?: number;
  auxiliaryArrays?: { label: string; array: number[]; highlights?: number[] }[];
}

// Graph Visualizer Types
export interface GraphNode {
  id: string;
  x: number;
  y: number;
  state: "default" | "visiting" | "visited" | "path" | "start" | "end";
  distance?: number;
  parent?: string;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
  state: "default" | "exploring" | "visited" | "path";
}

export interface GraphStep extends VisualizerStep {
  nodes: GraphNode[];
  edges: GraphEdge[];
  queue?: string[];
  stack?: string[];
}

// Playback Controls
export interface PlaybackControls {
  state: PlaybackState;
  currentStep: number;
  totalSteps: number;
  speed: number; // milliseconds per step
  play: () => void;
  pause: () => void;
  reset: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  setSpeed: (speed: number) => void;
  goToStep: (step: number) => void;
}

// Algorithm Generator Type
export type AlgorithmGenerator<T extends VisualizerStep = VisualizerStep> = Generator<
  T,
  void,
  unknown
>;
