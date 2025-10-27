"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { GraphVisualizer } from "@/components/visualizers/GraphVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { dfsGenerator } from "@/lib/algorithms/dfs";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { generateSampleGraph } from "@/lib/visualizers/graphHelpers";

export default function DFSPage() {
  const [nodeCount, setNodeCount] = useState(8);
  const [graph, setGraph] = useState(() => generateSampleGraph(8, 760, 460));
  const [startNode, setStartNode] = useState("A");
  const [targetNode, setTargetNode] = useState<string | undefined>("H");

  const generatorFn = useCallback(
    () => dfsGenerator(graph, startNode, targetNode),
    [graph, startNode, targetNode]
  );
  const playback = useVisualizerPlayback({ generatorFn });

  function handleRegenerateGraph() {
    const newGraph = generateSampleGraph(nodeCount, 760, 460);
    setGraph(newGraph);
    setStartNode("A");
    setTargetNode(nodeCount >= 8 ? "H" : undefined);
  }

  function handleNodeCountChange(value: number[]) {
    const count = value[0];
    setNodeCount(count);
    const newGraph = generateSampleGraph(count, 760, 460);
    setGraph(newGraph);
    setStartNode("A");
    setTargetNode(count >= 8 ? "H" : undefined);
  }

  const nodeIds = graph.nodes.map((n) => n.id);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Depth-First Search (DFS)</h1>
        <p className="text-muted-foreground">
          Watch DFS explore deeply before backtracking using a stack data structure
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Visualizer */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Visualization</CardTitle>
              <CardDescription>
                {playback.currentStepIndex < playback.totalSteps
                  ? playback.currentStep?.description || "Ready to search"
                  : "Search complete"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <GraphVisualizer
                step={playback.currentStep}
                stepIndex={playback.currentStepIndex}
                width={800}
                height={500}
              />
              <PlaybackControls
                playbackState={playback.playbackState}
                currentStep={playback.currentStepIndex}
                totalSteps={playback.totalSteps}
                speed={playback.speed}
                onPlay={playback.play}
                onPause={playback.pause}
                onStepForward={playback.stepForward}
                onStepBackward={playback.stepBackward}
                onReset={playback.reset}
                onSpeedChange={playback.setSpeed}
                onSeek={playback.goToStep}
              />
            </CardContent>
          </Card>
        </div>

        {/* Configuration Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Graph Configuration</CardTitle>
              <CardDescription>Configure the search parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="node-count">Number of Nodes: {nodeCount}</Label>
                <Slider
                  id="node-count"
                  min={5}
                  max={20}
                  step={1}
                  value={[nodeCount]}
                  onValueChange={handleNodeCountChange}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground">
                  Adjust the number of nodes in the graph (5-20)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="start-node">Start Node</Label>
                <Select value={startNode} onValueChange={setStartNode}>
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

              <div className="space-y-2">
                <Label htmlFor="target-node">Target Node (Optional)</Label>
                <Select
                  value={targetNode || "none"}
                  onValueChange={(value) => setTargetNode(value === "none" ? undefined : value)}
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

              <Button
                onClick={handleRegenerateGraph}
                className="w-full"
                variant="outline"
              >
                Generate New Graph
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Algorithm Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="font-semibold mb-1">Time Complexity:</p>
                <p className="text-muted-foreground">O(V + E) - visits all vertices and edges</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Space Complexity:</p>
                <p className="text-muted-foreground">O(V) - stack can hold all vertices</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Characteristics:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Deep exploration before backtracking</li>
                  <li>Uses stack (LIFO) data structure</li>
                  <li>Memory efficient for deep graphs</li>
                  <li>May not find shortest path</li>
                  <li>Explores one branch completely first</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Use Cases:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Topological sorting</li>
                  <li>Detecting cycles in graphs</li>
                  <li>Finding connected components</li>
                  <li>Maze solving</li>
                  <li>Path finding (not shortest)</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">How It Works:</p>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Start at source node, push to stack</li>
                  <li>While stack not empty:</li>
                  <li className="ml-4">• Pop top node from stack</li>
                  <li className="ml-4">• Visit node if not visited</li>
                  <li className="ml-4">• Push unvisited neighbors to stack</li>
                  <li className="ml-4">• Go deep before backtracking</li>
                  <li>Continue until stack empty or target found</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
