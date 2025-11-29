"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { RefreshCw } from "lucide-react";

interface GraphConfigPanelProps {
  /** Current node count */
  nodeCount: number;
  /** Min node count */
  minNodes?: number;
  /** Max node count */
  maxNodes?: number;
  /** Available node IDs for start/target selection */
  nodeIds: string[];
  /** Selected start node */
  startNode: string;
  /** Selected target node (optional for full traversal) */
  targetNode?: string;
  /** Show target node selector */
  showTargetNode?: boolean;
  /** Callback when node count changes */
  onNodeCountChange: (count: number) => void;
  /** Callback when start node changes */
  onStartNodeChange: (nodeId: string) => void;
  /** Callback when target node changes */
  onTargetNodeChange?: (nodeId: string | undefined) => void;
  /** Callback when regenerate button clicked */
  onRegenerate: () => void;
  /** Custom title */
  title?: string;
  /** Custom description */
  description?: string;
  /** Extra content to add below the generate button */
  children?: React.ReactNode;
}

/**
 * GraphConfigPanel
 *
 * Reusable configuration panel for graph-based visualizers.
 * Provides controls for node count, start/target nodes, and regeneration.
 *
 * TODO: Add edge density slider
 * TODO: Add weighted/directed toggles
 * TODO: Add graph type selector (random, tree, grid, etc.)
 */
export function GraphConfigPanel({
  nodeCount,
  minNodes = 5,
  maxNodes = 20,
  nodeIds,
  startNode,
  targetNode,
  showTargetNode = true,
  onNodeCountChange,
  onStartNodeChange,
  onTargetNodeChange,
  onRegenerate,
  title = "Graph Configuration",
  description = "Configure the search parameters",
  children,
}: GraphConfigPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Node Count Slider */}
        <div className="space-y-2">
          <Label htmlFor="node-count">Number of Nodes: {nodeCount}</Label>
          <Slider
            id="node-count"
            min={minNodes}
            max={maxNodes}
            step={1}
            value={[nodeCount]}
            onValueChange={(values) => onNodeCountChange(values[0])}
            className="w-full"
          />
          <p className="text-xs text-muted-foreground">
            Adjust the number of nodes ({minNodes}-{maxNodes})
          </p>
        </div>

        {/* Start Node Select */}
        <div className="space-y-2">
          <Label htmlFor="start-node">Start Node</Label>
          <Select value={startNode} onValueChange={onStartNodeChange}>
            <SelectTrigger id="start-node">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {nodeIds.map((id) => (
                <SelectItem key={id} value={id}>
                  Node {id}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Target Node Select (Optional) */}
        {showTargetNode && onTargetNodeChange && (
          <div className="space-y-2">
            <Label htmlFor="target-node">Target Node (Optional)</Label>
            <Select
              value={targetNode || "none"}
              onValueChange={(value) =>
                onTargetNodeChange(value === "none" ? undefined : value)
              }
            >
              <SelectTrigger id="target-node">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None (Full Traversal)</SelectItem>
                {nodeIds.map((id) => (
                  <SelectItem key={id} value={id}>
                    Node {id}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Generate Button */}
        <Button onClick={onRegenerate} className="w-full" variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Generate New Graph
        </Button>

        {/* Extra content slot */}
        {children}
      </CardContent>
    </Card>
  );
}
