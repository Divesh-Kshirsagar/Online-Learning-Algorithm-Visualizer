"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TreeVisualizer } from "@/components/visualizers/TreeVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { bstInsertGenerator } from "@/lib/algorithms/bst-insert";
import { bstSearchGenerator } from "@/lib/algorithms/bst-search";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { generateBalancedBST, calculateTreeLayout } from "@/lib/visualizers/treeHelpers";
import { TreeNode, TreeEdge } from "@/types/tree";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

export default function BSTPage() {
  const initialTree = generateBalancedBST();
  const layoutedNodes = calculateTreeLayout(initialTree.nodes, initialTree.edges, initialTree.root, 760, 460);
  
  const [nodes, setNodes] = useState<TreeNode[]>(layoutedNodes);
  const [edges, setEdges] = useState<TreeEdge[]>(initialTree.edges);
  const [root, setRoot] = useState<string | undefined>(initialTree.root);

  const [insertValue, setInsertValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [activeTab, setActiveTab] = useState<"insert" | "search">("insert");
  const [zoom, setZoom] = useState<number>(1);

  const insertGeneratorFn = useCallback(
    () => bstInsertGenerator(nodes, edges, root, parseInt(insertValue), 760, 460),
    [nodes, edges, root, insertValue]
  );

  const searchGeneratorFn = useCallback(
    () => bstSearchGenerator(nodes, edges, root, parseInt(searchValue), 760, 460),
    [nodes, edges, root, searchValue]
  );

  const insertPlayback = useVisualizerPlayback({ generatorFn: insertGeneratorFn });
  const searchPlayback = useVisualizerPlayback({ generatorFn: searchGeneratorFn });

  const currentPlayback = activeTab === "insert" ? insertPlayback : searchPlayback;

  function handleGenerateTree() {
    const tree = generateBalancedBST();
    const layoutedNodes = calculateTreeLayout(tree.nodes, tree.edges, tree.root, 760, 460);
    setNodes(layoutedNodes);
    setEdges(tree.edges);
    setRoot(tree.root);
    insertPlayback.reset();
    searchPlayback.reset();
  }

  function handleClearTree() {
    setNodes([]);
    setEdges([]);
    setRoot(undefined);
    insertPlayback.reset();
    searchPlayback.reset();
  }

  function applyInsertResult() {
    if (insertPlayback.totalSteps === 0) return;
    
    const lastStep = insertPlayback.currentStep;
    if (lastStep) {
      setNodes(lastStep.nodes.map(n => ({ ...n, state: "default" })));
      setEdges(lastStep.edges.map(e => ({ ...e, state: "default" })));
      setRoot(lastStep.root);
      setInsertValue("");
    }
  }

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.1, 2));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.1, 0.3));
  };

  const handleResetZoom = () => {
    setZoom(1);
  };

  const treeSize = nodes.length;
  const treeHeight = calculateHeight(root, edges);

  function calculateHeight(nodeId: string | undefined, edges: TreeEdge[]): number {
    if (!nodeId) return 0;
    
    const leftEdge = edges.find(e => e.from === nodeId && e.type === "left");
    const rightEdge = edges.find(e => e.from === nodeId && e.type === "right");
    
    const leftHeight = leftEdge ? calculateHeight(leftEdge.to, edges) : 0;
    const rightHeight = rightEdge ? calculateHeight(rightEdge.to, edges) : 0;
    
    return 1 + Math.max(leftHeight, rightHeight);
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Binary Search Tree (BST)</h1>
        <p className="text-muted-foreground">
          A tree data structure where left children are smaller and right children are larger
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Visualizer */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Visualization</CardTitle>
              <CardDescription>
                {currentPlayback.currentStepIndex < currentPlayback.totalSteps
                  ? currentPlayback.currentStep?.description || "Ready"
                  : "Operation complete"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Zoom Controls */}
              <div className="flex items-center justify-end gap-2 mb-2">
                <span className="text-sm text-muted-foreground">
                  Zoom: {Math.round(zoom * 100)}%
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleZoomOut}
                  disabled={zoom <= 0.3}
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleResetZoom}
                >
                  <Maximize2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleZoomIn}
                  disabled={zoom >= 2}
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
              </div>

              {/* Scrollable container for zoom */}
              <div className="overflow-auto border rounded-lg" style={{ maxHeight: '540px' }}>
                <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
                  <TreeVisualizer
                    step={currentPlayback.currentStep || { nodes, edges, root, description: "Binary Search Tree", timestamp: Date.now() }}
                    stepIndex={currentPlayback.currentStepIndex}
                    width={800}
                    height={500}
                  />
                </div>
              </div>
              
              <PlaybackControls
                playbackState={currentPlayback.playbackState}
                currentStep={currentPlayback.currentStepIndex}
                totalSteps={currentPlayback.totalSteps}
                speed={currentPlayback.speed}
                onPlay={currentPlayback.play}
                onPause={currentPlayback.pause}
                onStepForward={currentPlayback.stepForward}
                onStepBackward={currentPlayback.stepBackward}
                onReset={currentPlayback.reset}
                onSpeedChange={currentPlayback.setSpeed}
                onSeek={currentPlayback.goToStep}
              />
            </CardContent>
          </Card>
        </div>

        {/* Configuration Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Tree Operations</CardTitle>
              <CardDescription>Perform BST operations</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "insert" | "search")}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="insert">Insert</TabsTrigger>
                  <TabsTrigger value="search">Search</TabsTrigger>
                </TabsList>

                <TabsContent value="insert" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="insert-value">Value to Insert</Label>
                    <Input
                      id="insert-value"
                      type="number"
                      placeholder="Enter a number (1-100)"
                      value={insertValue}
                      onChange={(e) => setInsertValue(e.target.value)}
                      min={1}
                      max={100}
                    />
                  </div>
                  <Button
                    onClick={() => insertPlayback.reset()}
                    disabled={!insertValue || insertPlayback.playbackState === "playing"}
                    className="w-full"
                  >
                    Visualize Insert
                  </Button>
                  {insertPlayback.playbackState === "finished" && (
                    <Button
                      onClick={applyInsertResult}
                      variant="outline"
                      className="w-full"
                    >
                      Apply Insert to Tree
                    </Button>
                  )}
                </TabsContent>

                <TabsContent value="search" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="search-value">Value to Search</Label>
                    <Input
                      id="search-value"
                      type="number"
                      placeholder="Enter a number to find"
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                    />
                  </div>
                  <Button
                    onClick={() => searchPlayback.reset()}
                    disabled={!searchValue || searchPlayback.playbackState === "playing" || nodes.length === 0}
                    className="w-full"
                  >
                    Visualize Search
                  </Button>
                </TabsContent>
              </Tabs>

              <div className="pt-4 space-y-2 border-t mt-4">
                <Button
                  onClick={handleGenerateTree}
                  variant="outline"
                  className="w-full"
                >
                  Generate Sample Tree
                </Button>
                <Button
                  onClick={handleClearTree}
                  variant="outline"
                  className="w-full"
                >
                  Clear Tree
                </Button>
              </div>

              <div className="pt-4 space-y-1 text-sm border-t mt-4">
                <p><span className="font-semibold">Nodes:</span> {treeSize}</p>
                <p><span className="font-semibold">Height:</span> {treeHeight}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Algorithm Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="font-semibold mb-1">Time Complexity:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Best/Average: O(log n) - balanced tree</li>
                  <li>Worst: O(n) - skewed tree</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Space Complexity:</p>
                <p className="text-muted-foreground">O(h) for recursion stack</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Properties:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Left subtree values &lt; node value</li>
                  <li>Right subtree values &gt; node value</li>
                  <li>No duplicate values allowed</li>
                  <li>In-order traversal gives sorted order</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Use Cases:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Sorted data storage</li>
                  <li>Database indexing</li>
                  <li>Priority queues</li>
                  <li>Symbol tables</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
