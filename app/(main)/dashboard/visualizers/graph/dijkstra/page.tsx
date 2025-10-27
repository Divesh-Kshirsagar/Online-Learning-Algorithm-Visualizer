"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { GraphVisualizer } from "@/components/visualizers/GraphVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { dijkstraGenerator } from "@/lib/algorithms/dijkstra";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { generateWeightedGraph } from "@/lib/visualizers/graphHelpers";

export default function DijkstraPage() {
  const [nodeCount, setNodeCount] = useState(8);
  const [graph, setGraph] = useState(() => generateWeightedGraph(8, 760, 460));
  const [startNode, setStartNode] = useState("A");
  const [targetNode, setTargetNode] = useState("H");

  const generatorFn = useCallback(
    () => dijkstraGenerator(graph, startNode, targetNode),
    [graph, startNode, targetNode]
  );
  const playback = useVisualizerPlayback({ generatorFn });

  function handleRegenerateGraph() {
    const newGraph = generateWeightedGraph(nodeCount, 760, 460);
    setGraph(newGraph);
    setStartNode("A");
    setTargetNode(nodeCount >= 8 ? "H" : "A");
  }

  function handleNodeCountChange(value: number[]) {
    const count = value[0];
    setNodeCount(count);
    const newGraph = generateWeightedGraph(count, 760, 460);
    setGraph(newGraph);
    setStartNode("A");
    setTargetNode(count >= 8 ? "H" : "A");
  }

  const nodeIds = graph.nodes.map((n) => n.id);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Dijkstra's Algorithm</h1>
        <p className="text-muted-foreground">
          Find the shortest path in weighted graphs using greedy approach with priority queue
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
                  ? playback.currentStep?.description || "Ready to find shortest path"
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
              <CardDescription>Configure the shortest path search</CardDescription>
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
                <Label htmlFor="target-node">Target Node</Label>
                <Select value={targetNode} onValueChange={setTargetNode}>
                  <SelectTrigger id="target-node">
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

              <Button
                onClick={handleRegenerateGraph}
                className="w-full"
                variant="outline"
              >
                Generate New Weighted Graph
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
                <p className="text-muted-foreground">O((V + E) log V) with priority queue</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Space Complexity:</p>
                <p className="text-muted-foreground">O(V) for distances and queue</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Requirements:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Non-negative edge weights only</li>
                  <li>Works on directed/undirected graphs</li>
                  <li>Finds optimal solution (shortest path)</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Characteristics:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Greedy algorithm approach</li>
                  <li>Always picks minimum distance node</li>
                  <li>Edge relaxation technique</li>
                  <li>Guarantees shortest path</li>
                  <li>Cannot handle negative weights</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Use Cases:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>GPS navigation systems</li>
                  <li>Network routing protocols</li>
                  <li>Flight path optimization</li>
                  <li>Social network analysis</li>
                  <li>Game pathfinding</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">How It Works:</p>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Set start distance to 0, others to ∞</li>
                  <li>Add start to priority queue</li>
                  <li>While queue not empty:</li>
                  <li className="ml-4">• Extract node with min distance</li>
                  <li className="ml-4">• For each neighbor:</li>
                  <li className="ml-4">• Try to relax the edge</li>
                  <li className="ml-4">• Update if shorter path found</li>
                  <li>Reconstruct path using parent pointers</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
