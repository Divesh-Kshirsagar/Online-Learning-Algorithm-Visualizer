"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TreeVisualizer } from "@/components/visualizers/TreeVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { AlgorithmInfoCard } from "@/components/visualizers/AlgorithmInfoCard";
import { bstInsertGenerator } from "@/lib/algorithms/bst-insert";
import { bstSearchGenerator } from "@/lib/algorithms/bst-search";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { generateBalancedBST, calculateTreeLayout } from "@/lib/visualizers/treeHelpers";
import { TreeNode, TreeEdge } from "@/types/tree";
import { bstMetadata } from "@/lib/algorithms/metadata";
import { ZoomIn, ZoomOut, Maximize2, RefreshCw, Trash2 } from "lucide-react";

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
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{bstMetadata.name}</h2>
        <p className="text-muted-foreground">{bstMetadata.description}</p>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Left: Visualizer + Controls */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Visualization</CardTitle>
              <CardDescription>
                {currentPlayback.currentStep?.description || "Click Play to start"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Zoom Controls */}
              <div className="flex items-center justify-end gap-2">
                <span className="text-sm text-muted-foreground">
                  Zoom: {Math.round(zoom * 100)}%
                </span>
                <Button variant="outline" size="icon" onClick={handleZoomOut} disabled={zoom <= 0.3}>
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={handleResetZoom}>
                  <Maximize2 className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={handleZoomIn} disabled={zoom >= 2}>
                  <ZoomIn className="h-4 w-4" />
                </Button>
              </div>

              {/* Scrollable container for zoom */}
              <div className="overflow-auto border rounded-lg" style={{ maxHeight: "540px" }}>
                <div style={{ transform: `scale(${zoom})`, transformOrigin: "top left" }}>
                  <TreeVisualizer
                    step={currentPlayback.currentStep || { nodes, edges, root, description: "Binary Search Tree", timestamp: Date.now() }}
                    stepIndex={currentPlayback.currentStepIndex}
                    width={800}
                    height={500}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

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
        </div>

        {/* Right: Config Panel + Info Card */}
        <div className="space-y-4">
          {/* BST Operations Card - Custom for BST with tabs */}
          <Card>
            <CardHeader>
              <CardTitle>Tree Operations</CardTitle>
              <CardDescription>Perform BST operations</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Tree Stats */}
              <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-muted/50 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground">Nodes</p>
                  <p className="text-lg font-semibold">{treeSize}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Height</p>
                  <p className="text-lg font-semibold">{treeHeight}</p>
                </div>
              </div>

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
                    <Button onClick={applyInsertResult} variant="outline" className="w-full">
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

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t mt-4">
                <Button onClick={handleGenerateTree} className="flex-1" variant="outline">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  New Tree
                </Button>
                <Button onClick={handleClearTree} variant="outline" size="icon">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <AlgorithmInfoCard metadata={bstMetadata} defaultExpanded={["complexity"]} />
        </div>
      </div>
    </div>
  );
}
