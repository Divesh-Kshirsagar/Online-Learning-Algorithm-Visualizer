"use client";

// TODO: Refactor to use VisualizerPageLayout with custom HeapConfigPanel
// This page has specialized UI features:
// - Dual visualization (tree + array representation)
// - Min/Max heap toggle
// - Insert/Extract tabs with different operations
// - Apply insertion/extraction buttons
// - Zoom controls
// Consider creating:
// - HeapConfigPanel with tabs for insert/extract operations
// - HeapMetadata in lib/algorithms/metadata/tree.ts

import { useState, useCallback } from "react";
import { HeapVisualizer } from "@/components/visualizers/HeapVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { heapInsertGenerator, heapExtractGenerator } from "@/lib/algorithms/heap-insert";
import { TreeStep } from "@/types/tree";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Info, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

export default function HeapPage() {
  const [heapArray, setHeapArray] = useState<number[]>([10, 20, 15, 30, 40]);
  const [insertValue, setInsertValue] = useState<string>("");
  const [isMinHeap, setIsMinHeap] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<"insert" | "extract">("insert");
  const [showApplyButton, setShowApplyButton] = useState(false);
  const [zoom, setZoom] = useState<number>(1);

  const insertGeneratorFn = useCallback(() => {
    const value = parseInt(insertValue);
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
    
    setShowApplyButton(true);
    return heapInsertGenerator(heapArray, value, isMinHeap);
  }, [heapArray, insertValue, isMinHeap]);

  const extractGeneratorFn = useCallback(() => {
    return heapExtractGenerator(heapArray, isMinHeap);
  }, [heapArray, isMinHeap]);

  const insertPlayback = useVisualizerPlayback<TreeStep>({ generatorFn: insertGeneratorFn });
  const extractPlayback = useVisualizerPlayback<TreeStep>({ generatorFn: extractGeneratorFn });

  const currentPlayback = activeTab === "insert" ? insertPlayback : extractPlayback;

  const handleGenerateHeap = () => {
    const newHeap = isMinHeap
      ? [10, 20, 15, 30, 40, 25, 18]
      : [50, 40, 35, 30, 20, 25, 15];
    setHeapArray(newHeap);
    setShowApplyButton(false);
    insertPlayback.reset();
    extractPlayback.reset();
  };

  const handleClearHeap = () => {
    setHeapArray([]);
    setShowApplyButton(false);
    insertPlayback.reset();
    extractPlayback.reset();
  };

  const handleVisualize = () => {
    if (!insertValue.trim()) return;
    setShowApplyButton(false);
    insertPlayback.play();
  };

  const handleApplyInsertion = () => {
    if (insertPlayback.currentStep?.arrayRepresentation) {
      const newArray = insertPlayback.currentStep.arrayRepresentation.map(el => el.value);
      setHeapArray(newArray);
      setShowApplyButton(false);
      insertPlayback.reset();
      setInsertValue("");
    }
  };

  const handleExtract = () => {
    extractPlayback.play();
  };

  const handleApplyExtraction = () => {
    if (extractPlayback.currentStep?.arrayRepresentation) {
      const newArray = extractPlayback.currentStep.arrayRepresentation.map(el => el.value);
      setHeapArray(newArray);
      extractPlayback.reset();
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

  const currentStep = currentPlayback.currentStep || {
    nodes: [],
    edges: [],
    description: `${isMinHeap ? 'Min' : 'Max'}-Heap visualization. Insert or extract values to see heap operations.`,
    timestamp: Date.now(),
    arrayRepresentation: heapArray.map((val, idx) => ({
      value: val,
      index: idx,
      state: "default" as const,
    })),
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Binary Heap Operations</h1>
        <p className="text-muted-foreground">
          Visualize heap insert and extract operations with dual array/tree representation
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Configuration</CardTitle>
            <CardDescription>
              Configure the heap and operations
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Heap Type Toggle */}
            <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
              <Label htmlFor="heap-type" className="font-semibold">
                {isMinHeap ? "Min-Heap" : "Max-Heap"}
              </Label>
              <Switch
                id="heap-type"
                checked={!isMinHeap}
                onCheckedChange={(checked) => {
                  setIsMinHeap(!checked);
                  handleClearHeap();
                }}
              />
            </div>

            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "insert" | "extract")}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="insert">Insert</TabsTrigger>
                <TabsTrigger value="extract">Extract</TabsTrigger>
              </TabsList>

              <TabsContent value="insert" className="space-y-3">
                <div>
                  <Label htmlFor="insert-value">Value to Insert</Label>
                  <div className="flex gap-2 mt-1">
                    <Input
                      id="insert-value"
                      type="number"
                      placeholder="Enter number..."
                      value={insertValue}
                      onChange={(e) => setInsertValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleVisualize();
                      }}
                    />
                    <Button onClick={handleVisualize} disabled={!insertValue.trim()}>
                      Visualize
                    </Button>
                  </div>
                </div>

                {showApplyButton && insertPlayback.playbackState === "finished" && (
                  <Button 
                    onClick={handleApplyInsertion} 
                    className="w-full"
                    variant="default"
                  >
                    Apply Insertion
                  </Button>
                )}
              </TabsContent>

              <TabsContent value="extract" className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Extract the {isMinHeap ? "minimum" : "maximum"} value from the heap
                </p>
                <Button onClick={handleExtract} className="w-full" disabled={heapArray.length === 0}>
                  Extract {isMinHeap ? "Min" : "Max"}
                </Button>
                {extractPlayback.playbackState === "finished" && (
                  <Button 
                    onClick={handleApplyExtraction} 
                    className="w-full"
                    variant="outline"
                  >
                    Apply Extraction
                  </Button>
                )}
              </TabsContent>
            </Tabs>

            <div className="pt-4 border-t space-y-2">
              <Button onClick={handleGenerateHeap} variant="outline" className="w-full">
                Generate Sample Heap
              </Button>
              <Button onClick={handleClearHeap} variant="outline" className="w-full">
                Clear Heap
              </Button>
            </div>

            <div className="pt-4 border-t space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Elements:</span>
                <span className="font-medium">{heapArray.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Height:</span>
                <span className="font-medium">
                  {heapArray.length > 0 ? Math.floor(Math.log2(heapArray.length)) + 1 : 0}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Visualization Panel */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Visualization</CardTitle>
            <CardDescription>
              {currentStep.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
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
            <div className="overflow-auto border rounded-lg" style={{ maxHeight: '600px' }}>
              <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
                <HeapVisualizer 
                  step={currentStep} 
                  stepIndex={currentPlayback.currentStepIndex}
                  width={760} 
                  height={550} 
                />
              </div>
            </div>
            
            <div className="mt-4">
              <PlaybackControls 
                playbackState={currentPlayback.playbackState}
                currentStep={currentPlayback.currentStepIndex}
                totalSteps={currentPlayback.totalSteps}
                speed={currentPlayback.speed}
                onPlay={currentPlayback.play}
                onPause={currentPlayback.pause}
                onReset={currentPlayback.reset}
                onStepForward={currentPlayback.stepForward}
                onStepBackward={currentPlayback.stepBackward}
                onSpeedChange={currentPlayback.setSpeed}
                onSeek={currentPlayback.goToStep}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Algorithm Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Heap Properties
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <h4 className="font-semibold mb-1">Complete Binary Tree</h4>
              <p className="text-sm text-muted-foreground">
                All levels filled except possibly the last, which fills left to right
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Heap Property</h4>
              <p className="text-sm text-muted-foreground">
                <strong>Min-Heap:</strong> Parent ≤ Children (root is minimum)
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Max-Heap:</strong> Parent ≥ Children (root is maximum)
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Array Representation</h4>
              <p className="text-xs text-muted-foreground font-mono">
                Parent: (i-1)/2 | Left: 2i+1 | Right: 2i+2
              </p>
              <p className="text-sm text-muted-foreground">
                Index 0 is the root, efficient storage without pointers
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Complexity & Use Cases
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <h4 className="font-semibold mb-1">Time Complexity</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li><span className="font-mono">Insert:</span> O(log n) - bubble up</li>
                <li><span className="font-mono">Extract Min/Max:</span> O(log n) - bubble down</li>
                <li><span className="font-mono">Peek Min/Max:</span> O(1) - just read root</li>
                <li><span className="font-mono">Build Heap:</span> O(n) - heapify</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-1">Common Applications</h4>
              <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                <li>Priority Queues (task scheduling)</li>
                <li>Heap Sort algorithm</li>
                <li>Dijkstra's shortest path</li>
                <li>K largest/smallest elements</li>
                <li>Median maintenance</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          <strong>Dual Visualization:</strong> The tree structure (top) shows the logical heap organization,
          while the array (bottom) shows the actual memory representation. Watch how bubble-up (insert) and
          bubble-down (extract) operations maintain the heap property!
        </AlertDescription>
      </Alert>
    </div>
  );
}
