"use client";

// TODO: Refactor to use VisualizerPageLayout with custom AVLConfigPanel
// This page has specialized UI features:
// - Insert value with debounced validation
// - Auto-apply after playback
// - Tree statistics (nodes, height, balance factor, rotations)
// - Insertion history display
// - Zoom controls
// Consider creating:
// - AVLConfigPanel with insert/stats sections
// - Shared TreeStatsDisplay component
// - AVLTreeMetadata in lib/algorithms/metadata/tree.ts

import { useState, useCallback, useEffect } from "react";
import { TreeVisualizer } from "@/components/visualizers/TreeVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { useDebounce } from "@/hooks/use-debounce";
import { avlInsertGenerator } from "@/lib/algorithms/avl-insert";
import { generateBalancedBST, generateSampleBST, calculateTreeLayout } from "@/lib/visualizers/treeHelpers";
import { TreeNode, TreeEdge, TreeStep } from "@/types/tree";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Info, ZoomIn, ZoomOut, Maximize2, RotateCw, Plus, Trash2, AlertCircle } from "lucide-react";

export default function AVLTreePage() {
  const [nodes, setNodes] = useState<TreeNode[]>([]);
  const [edges, setEdges] = useState<TreeEdge[]>([]);
  const [root, setRoot] = useState<string | undefined>(undefined);
  const [inputValue, setInputValue] = useState<string>("");
  const [inputError, setInputError] = useState<string>("");
  const [zoom, setZoom] = useState<number>(1);
  const [insertionHistory, setInsertionHistory] = useState<number[]>([]);

  // Debounce input validation to reduce re-renders
  const debouncedInput = useDebounce(inputValue, 300);

  const generatorFn = useCallback(() => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      return (function* () {
        yield {
          nodes: [],
          edges: [],
          description: "Please enter a valid number",
          timestamp: Date.now(),
        };
      })();
    }
    
    // Check for duplicates
    if (nodes.some(n => n.value === value)) {
      return (function* () {
        yield {
          nodes,
          edges,
          root,
          description: `Value ${value} already exists in the tree`,
          timestamp: Date.now(),
        };
      })();
    }
    
    return avlInsertGenerator(nodes, edges, root, value);
  }, [nodes, edges, root, inputValue]);

  const playback = useVisualizerPlayback<TreeStep>({ generatorFn });

  // Validate input with debouncing to avoid excessive re-renders
  useEffect(() => {
    if (!debouncedInput.trim()) {
      setInputError("");
      return;
    }

    const value = parseInt(debouncedInput);
    if (isNaN(value)) {
      setInputError("Please enter a valid number");
    } else if (value < 1 || value > 999) {
      setInputError("Value must be between 1 and 999");
    } else if (nodes.some(n => n.value === value)) {
      setInputError("Value already exists in tree");
    } else {
      setInputError("");
    }
  }, [debouncedInput, nodes]);

  // Auto-apply insertion when playback finishes
  useEffect(() => {
    if (playback.playbackState === "finished" && playback.currentStep && inputValue) {
      const value = parseInt(inputValue);
      if (!isNaN(value) && !nodes.some(n => n.value === value)) {
        // Auto-apply after a short delay
        const timer = setTimeout(() => {
          handleApplyInsertion();
        }, 500);
        return () => clearTimeout(timer);
      }
    }
  }, [playback.playbackState]);

  const handleGenerateBalanced = () => {
    const tree = generateBalancedBST();
    const layoutedNodes = calculateTreeLayout(
      tree.nodes, 
      tree.edges, 
      tree.root, 
      760, 
      460
    );
    
    setNodes(layoutedNodes);
    setEdges(tree.edges);
    setRoot(tree.root);
    setInsertionHistory([]);
    playback.reset();
  };

  const handleGenerateRandom = () => {
    const tree = generateSampleBST(7);
    const layoutedNodes = calculateTreeLayout(
      tree.nodes, 
      tree.edges, 
      tree.root, 
      760, 
      460
    );
    
    setNodes(layoutedNodes);
    setEdges(tree.edges);
    setRoot(tree.root);
    setInsertionHistory([]);
    playback.reset();
  };

  const handleClearTree = () => {
    setNodes([]);
    setEdges([]);
    setRoot(undefined);
    setInsertionHistory([]);
    setInputValue("");
    setInputError("");
    playback.reset();
  };

  const handleVisualize = () => {
    if (!inputValue.trim() || inputError) return;
    
    const value = parseInt(inputValue);
    if (isNaN(value)) return;

    playback.play();
  };

  const handleApplyInsertion = () => {
    if (playback.currentStep) {
      const finalStep = playback.currentStep;
      
      // Clean up node states (remove highlighting)
      const cleanedNodes = finalStep.nodes.map(n => ({
        ...n,
        state: "default" as const
      }));
      
      const cleanedEdges = finalStep.edges.map(e => ({
        ...e,
        state: "default" as const
      }));

      setNodes(cleanedNodes);
      setEdges(cleanedEdges);
      setRoot(finalStep.root);
      
      const value = parseInt(inputValue);
      if (!isNaN(value)) {
        setInsertionHistory(prev => [...prev, value]);
      }
      
      setInputValue("");
      setInputError("");
      playback.reset();
    }
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.1, 2));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.1, 0.3));
  };

  const handleResetZoom = () => {
    setZoom(1);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !inputError && inputValue.trim()) {
      handleVisualize();
    }
  };

  const currentStep = playback.currentStep || {
    nodes,
    edges,
    root,
    description: nodes.length === 0 
      ? "Start by generating a tree or inserting values" 
      : "AVL Tree is balanced. Insert a value to see rotations.",
    timestamp: Date.now(),
  };

  const treeHeight = Math.max(...nodes.map(n => n.height || 0), 0);
  const nodeCount = nodes.length;
  const maxBalancedHeight = nodeCount > 0 ? Math.ceil(1.44 * Math.log2(nodeCount + 2)) : 0;
  const isBalanced = treeHeight <= maxBalancedHeight;

  const rotationCount = playback.totalSteps > 0 
    ? Math.max(0, Math.floor((playback.totalSteps - nodeCount) / 2))
    : 0;

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold">AVL Tree Visualizer</h1>
          <Badge variant={isBalanced ? "default" : "destructive"}>
            {isBalanced ? "Balanced" : "Unbalanced"}
          </Badge>
        </div>
        <p className="text-muted-foreground">
          A self-balancing binary search tree that maintains O(log n) height through rotations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Operations
            </CardTitle>
            <CardDescription>
              Insert values and manage the tree
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Insert Section */}
            <div className="space-y-2">
              <Label htmlFor="insert-value" className="text-base font-semibold">
                Insert Value
              </Label>
              <div className="flex gap-2">
                <div className="flex-1">
                  <Input
                    id="insert-value"
                    type="number"
                    placeholder="1-999"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}
                    className={inputError ? "border-destructive" : ""}
                    disabled={playback.playbackState === "playing"}
                  />
                  {inputError && (
                    <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {inputError}
                    </p>
                  )}
                </div>
                <Button 
                  onClick={handleVisualize} 
                  disabled={!inputValue.trim() || !!inputError || playback.playbackState === "playing"}
                  size="lg"
                >
                  Insert
                </Button>
              </div>
              
              {playback.playbackState === "finished" && playback.currentStep && (
                <Button 
                  onClick={handleApplyInsertion} 
                  className="w-full"
                  variant="default"
                >
                  <RotateCw className="h-4 w-4 mr-2" />
                  Apply & Continue
                </Button>
              )}
            </div>

            {/* Quick Actions */}
            <div className="pt-4 border-t space-y-2">
              <p className="text-sm font-semibold text-muted-foreground mb-2">Quick Actions</p>
              <Button 
                onClick={handleGenerateBalanced} 
                variant="outline" 
                className="w-full justify-start"
                disabled={playback.playbackState === "playing"}
              >
                Generate Balanced Tree
              </Button>
              <Button 
                onClick={handleGenerateRandom} 
                variant="outline" 
                className="w-full justify-start"
                disabled={playback.playbackState === "playing"}
              >
                Generate Random Tree
              </Button>
              <Button 
                onClick={handleClearTree} 
                variant="outline" 
                className="w-full justify-start text-destructive hover:text-destructive"
                disabled={playback.playbackState === "playing" || nodes.length === 0}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear Tree
              </Button>
            </div>

            {/* Tree Statistics */}
            <div className="pt-4 border-t space-y-3">
              <p className="text-sm font-semibold text-muted-foreground">Tree Statistics</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Nodes</p>
                  <p className="text-2xl font-bold">{nodeCount}</p>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Height</p>
                  <p className="text-2xl font-bold">{treeHeight}</p>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Max (Balanced)</p>
                  <p className="text-2xl font-bold">{maxBalancedHeight}</p>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Rotations</p>
                  <p className="text-2xl font-bold">{rotationCount}</p>
                </div>
              </div>
            </div>

            {/* Insertion History */}
            {insertionHistory.length > 0 && (
              <div className="pt-4 border-t space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">Recent Insertions</p>
                <div className="flex flex-wrap gap-1">
                  {insertionHistory.slice(-10).map((val, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {val}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Visualization Panel */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Visualization</CardTitle>
                <CardDescription className="mt-1">
                  {currentStep.description}
                </CardDescription>
              </div>
              {playback.playbackState === "playing" && (
                <Badge variant="outline" className="animate-pulse">
                  Running...
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {/* Zoom Controls */}
            <div className="flex items-center justify-end gap-2 mb-3">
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

            {/* Tree Visualization */}
            <div className="overflow-auto border rounded-lg bg-muted/20" style={{ maxHeight: '500px' }}>
              {nodes.length === 0 ? (
                <div className="flex items-center justify-center h-[460px] text-muted-foreground">
                  <div className="text-center">
                    <Info className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p className="text-lg font-medium">Empty Tree</p>
                    <p className="text-sm mt-1">Generate a tree or insert values to begin</p>
                  </div>
                </div>
              ) : (
                <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
                  <TreeVisualizer 
                    step={currentStep} 
                    stepIndex={playback.currentStepIndex}
                    width={760} 
                    height={460} 
                  />
                </div>
              )}
            </div>
            
            {/* Playback Controls */}
            {playback.totalSteps > 0 && (
              <div className="mt-4">
                <PlaybackControls 
                  playbackState={playback.playbackState}
                  currentStep={playback.currentStepIndex}
                  totalSteps={playback.totalSteps}
                  speed={playback.speed}
                  onPlay={playback.play}
                  onPause={playback.pause}
                  onReset={playback.reset}
                  onStepForward={playback.stepForward}
                  onStepBackward={playback.stepBackward}
                  onSpeedChange={playback.setSpeed}
                  onSeek={playback.goToStep}
                />
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Algorithm Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              AVL Tree Properties
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                Balance Factor (BF)
              </h4>
              <div className="bg-muted p-3 rounded-lg space-y-1">
                <p className="text-sm font-mono">
                  BF = height(left) - height(right)
                </p>
                <p className="text-xs text-muted-foreground">
                  ✓ Valid: -1, 0, +1 for all nodes
                </p>
                <p className="text-xs text-muted-foreground">
                  ✗ Invalid: |BF| &gt; 1 triggers rotation
                </p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Height Guarantee</h4>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>• Max height ≈ 1.44 × log₂(n + 2)</p>
                <p>• Guarantees O(log n) operations</p>
                <p>• Better than regular BST worst case O(n)</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Rotation Types</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <Badge variant="secondary" className="mt-0.5">LL</Badge>
                  <span className="text-muted-foreground">Left-Left → Single Right Rotation</span>
                </div>
                <div className="flex items-start gap-2">
                  <Badge variant="secondary" className="mt-0.5">RR</Badge>
                  <span className="text-muted-foreground">Right-Right → Single Left Rotation</span>
                </div>
                <div className="flex items-start gap-2">
                  <Badge variant="secondary" className="mt-0.5">LR</Badge>
                  <span className="text-muted-foreground">Left-Right → Double Rotation</span>
                </div>
                <div className="flex items-start gap-2">
                  <Badge variant="secondary" className="mt-0.5">RL</Badge>
                  <span className="text-muted-foreground">Right-Left → Double Rotation</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Complexity Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Time Complexity</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center bg-muted p-2 rounded">
                  <span className="text-sm">Insert</span>
                  <code className="text-sm font-mono text-green-600 dark:text-green-400">O(log n)</code>
                </div>
                <div className="flex justify-between items-center bg-muted p-2 rounded">
                  <span className="text-sm">Search</span>
                  <code className="text-sm font-mono text-green-600 dark:text-green-400">O(log n)</code>
                </div>
                <div className="flex justify-between items-center bg-muted p-2 rounded">
                  <span className="text-sm">Delete</span>
                  <code className="text-sm font-mono text-green-600 dark:text-green-400">O(log n)</code>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Guaranteed logarithmic time due to self-balancing
                </p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Space Complexity</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center bg-muted p-2 rounded">
                  <span className="text-sm">Tree Storage</span>
                  <code className="text-sm font-mono">O(n)</code>
                </div>
                <div className="flex justify-between items-center bg-muted p-2 rounded">
                  <span className="text-sm">Recursion Stack</span>
                  <code className="text-sm font-mono">O(log n)</code>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2">Key Advantages</h4>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                <li>Guaranteed worst-case performance</li>
                <li>Automatic self-balancing</li>
                <li>Ideal for frequent insertions/deletions</li>
                <li>Prevents degenerate cases</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Help Alert */}
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          <strong>How to use:</strong> Insert values one at a time to see the AVL tree automatically balance itself.
          Each insertion checks the balance factor (BF) of nodes. When |BF| &gt; 1, rotations are performed to restore balance.
          Watch the node labels showing values, heights, and balance factors throughout the process!
        </AlertDescription>
      </Alert>
    </div>
  );
}