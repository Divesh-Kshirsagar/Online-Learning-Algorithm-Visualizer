"use client";

// TODO: Refactor to use VisualizerPageLayout with custom TraversalConfigPanel
// This page has specialized UI with tabs for different traversal types and zoom controls
// Consider creating:
// - TraversalConfigPanel with embedded Tabs component
// - ZoomControls component for reuse across tree visualizers
// - TreeTraversalMetadata in lib/algorithms/metadata/tree.ts

import { useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TreeVisualizer } from "@/components/visualizers/TreeVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import {
  inOrderTraversalGenerator,
  preOrderTraversalGenerator,
  postOrderTraversalGenerator,
  levelOrderTraversalGenerator,
} from "@/lib/algorithms/tree-traversals";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { generateBalancedBST, calculateTreeLayout } from "@/lib/visualizers/treeHelpers";
import { TreeNode, TreeEdge } from "@/types/tree";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

type TraversalType = "inorder" | "preorder" | "postorder" | "levelorder";

export default function TreeTraversalsPage() {
  const initialTree = generateBalancedBST();
  const layoutedNodes = calculateTreeLayout(initialTree.nodes, initialTree.edges, initialTree.root, 760, 460);
  
  const [nodes, setNodes] = useState<TreeNode[]>(layoutedNodes);
  const [edges, setEdges] = useState<TreeEdge[]>(initialTree.edges);
  const [root, setRoot] = useState<string | undefined>(initialTree.root);

  const [activeTab, setActiveTab] = useState<TraversalType>("inorder");
  const [zoom, setZoom] = useState<number>(1);

  const inOrderGeneratorFn = useCallback(
    () => inOrderTraversalGenerator(nodes, edges, root, 760, 460),
    [nodes, edges, root]
  );

  const preOrderGeneratorFn = useCallback(
    () => preOrderTraversalGenerator(nodes, edges, root, 760, 460),
    [nodes, edges, root]
  );

  const postOrderGeneratorFn = useCallback(
    () => postOrderTraversalGenerator(nodes, edges, root, 760, 460),
    [nodes, edges, root]
  );

  const levelOrderGeneratorFn = useCallback(
    () => levelOrderTraversalGenerator(nodes, edges, root, 760, 460),
    [nodes, edges, root]
  );

  const inOrderPlayback = useVisualizerPlayback({ generatorFn: inOrderGeneratorFn });
  const preOrderPlayback = useVisualizerPlayback({ generatorFn: preOrderGeneratorFn });
  const postOrderPlayback = useVisualizerPlayback({ generatorFn: postOrderGeneratorFn });
  const levelOrderPlayback = useVisualizerPlayback({ generatorFn: levelOrderGeneratorFn });

  const playbackMap = {
    inorder: inOrderPlayback,
    preorder: preOrderPlayback,
    postorder: postOrderPlayback,
    levelorder: levelOrderPlayback,
  };

  const currentPlayback = playbackMap[activeTab];

  function handleGenerateTree() {
    const tree = generateBalancedBST();
    const layoutedNodes = calculateTreeLayout(tree.nodes, tree.edges, tree.root, 760, 460);
    setNodes(layoutedNodes);
    setEdges(tree.edges);
    setRoot(tree.root);
    
    // Reset all playbacks
    inOrderPlayback.reset();
    preOrderPlayback.reset();
    postOrderPlayback.reset();
    levelOrderPlayback.reset();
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

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Tree Traversals</h1>
        <p className="text-muted-foreground">
          Explore different ways to visit all nodes in a binary tree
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
                  : "Traversal complete"}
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
                    step={currentPlayback.currentStep || { nodes, edges, root, description: "Binary Tree", timestamp: Date.now() }}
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
              <CardTitle>Traversal Type</CardTitle>
              <CardDescription>Select a traversal method</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TraversalType)}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="inorder">In-Order</TabsTrigger>
                  <TabsTrigger value="preorder">Pre-Order</TabsTrigger>
                </TabsList>
                <TabsList className="grid w-full grid-cols-2 mt-2">
                  <TabsTrigger value="postorder">Post-Order</TabsTrigger>
                  <TabsTrigger value="levelorder">Level-Order</TabsTrigger>
                </TabsList>

                <div className="mt-6 space-y-4">
                  <TabsContent value="inorder" className="mt-0 space-y-3">
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-sm font-semibold mb-1">Order: Left → Root → Right</p>
                      <p className="text-xs text-muted-foreground">
                        For BST, produces values in sorted order
                      </p>
                    </div>
                    <Button onClick={() => inOrderPlayback.reset()} className="w-full" disabled={nodes.length === 0}>
                      Start In-Order Traversal
                    </Button>
                  </TabsContent>

                  <TabsContent value="preorder" className="mt-0 space-y-3">
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-sm font-semibold mb-1">Order: Root → Left → Right</p>
                      <p className="text-xs text-muted-foreground">
                        Used to create copy of tree, prefix expressions
                      </p>
                    </div>
                    <Button onClick={() => preOrderPlayback.reset()} className="w-full" disabled={nodes.length === 0}>
                      Start Pre-Order Traversal
                    </Button>
                  </TabsContent>

                  <TabsContent value="postorder" className="mt-0 space-y-3">
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-sm font-semibold mb-1">Order: Left → Right → Root</p>
                      <p className="text-xs text-muted-foreground">
                        Used for tree deletion, postfix expressions
                      </p>
                    </div>
                    <Button onClick={() => postOrderPlayback.reset()} className="w-full" disabled={nodes.length === 0}>
                      Start Post-Order Traversal
                    </Button>
                  </TabsContent>

                  <TabsContent value="levelorder" className="mt-0 space-y-3">
                    <div className="bg-muted p-3 rounded-lg">
                      <p className="text-sm font-semibold mb-1">Order: Level by Level (BFS)</p>
                      <p className="text-xs text-muted-foreground">
                        Uses queue, visits tree breadth-first
                      </p>
                    </div>
                    <Button onClick={() => levelOrderPlayback.reset()} className="w-full" disabled={nodes.length === 0}>
                      Start Level-Order Traversal
                    </Button>
                  </TabsContent>
                </div>
              </Tabs>

              <div className="pt-4 space-y-2 border-t mt-4">
                <Button
                  onClick={handleGenerateTree}
                  variant="outline"
                  className="w-full"
                >
                  Generate New Tree
                </Button>
              </div>

              <div className="pt-4 space-y-1 text-sm border-t mt-4">
                <p><span className="font-semibold">Nodes:</span> {treeSize}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Traversal Comparison</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="font-semibold mb-1">In-Order (L→R→R):</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>BST: produces sorted order</li>
                  <li>Recursive: O(n) time, O(h) space</li>
                  <li>Use: sorted output, expression trees</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Pre-Order (R→L→R):</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Root processed first</li>
                  <li>Use: tree copy, prefix notation</li>
                  <li>Easy to reconstruct tree</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Post-Order (L→R→R):</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Root processed last</li>
                  <li>Use: tree deletion, postfix</li>
                  <li>Children before parents</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Level-Order (BFS):</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Uses queue (FIFO)</li>
                  <li>Level by level traversal</li>
                  <li>Use: shortest path, serialization</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
