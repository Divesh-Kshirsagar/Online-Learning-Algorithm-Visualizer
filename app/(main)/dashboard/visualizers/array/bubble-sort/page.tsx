"use client";

import { useState, useCallback } from "react";
import { ArrayVisualizer } from "@/components/visualizers/ArrayVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { bubbleSortGenerator } from "@/lib/algorithms/bubbleSort";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shuffle } from "lucide-react";

export default function BubbleSortPage() {
  const [arraySize, setArraySize] = useState(10);
  const [arrayType, setArrayType] = useState<"random" | "sorted" | "reversed">("random");
  const [array, setArray] = useState<number[]>(() => generateArray(10, "random"));

  console.log("[BubbleSortPage] Render with array:", array);

  // Create generator factory function
  const generatorFn = useCallback(() => {
    console.log("[BubbleSortPage] Creating generator for array:", array);
    return bubbleSortGenerator(array);
  }, [array]);

  // Use playback hook
  const playback = useVisualizerPlayback({ generatorFn });

  console.log("[BubbleSortPage] Playback state:", {
    currentStepIndex: playback.currentStepIndex,
    totalSteps: playback.totalSteps,
    playbackState: playback.playbackState,
    hasCurrentStep: !!playback.currentStep,
  });

  function generateArray(size: number, type: "random" | "sorted" | "reversed"): number[] {
    const arr = Array.from({ length: size }, (_, i) => i + 1);
    
    switch (type) {
      case "random":
        return arr.sort(() => Math.random() - 0.5);
      case "sorted":
        return arr;
      case "reversed":
        return arr.reverse();
      default:
        return arr;
    }
  }

  const handleGenerateArray = () => {
    console.log("[BubbleSortPage] Generating new array");
    playback.reset();
    setArray(generateArray(arraySize, arrayType));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Bubble Sort</h2>
        <p className="text-muted-foreground">
          A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Visualizer */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Visualization</CardTitle>
              <CardDescription>{playback.currentStep?.description || "Ready to start"}</CardDescription>
            </CardHeader>
            <CardContent>
              {/* CRITICAL FIX: Pass stepIndex prop */}
              <ArrayVisualizer 
                step={playback.currentStep}
                stepIndex={playback.currentStepIndex}
              />
            </CardContent>
          </Card>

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

        {/* Configuration Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Array Configuration</CardTitle>
              <CardDescription>Configure the input array</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="array-size">Array Size: {arraySize}</Label>
                <Input
                  id="array-size"
                  type="range"
                  min="5"
                  max="50"
                  value={arraySize}
                  onChange={(e) => setArraySize(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="array-type">Initial Order</Label>
                <Select value={arrayType} onValueChange={(value: any) => setArrayType(value)}>
                  <SelectTrigger id="array-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="random">Random</SelectItem>
                    <SelectItem value="sorted">Sorted</SelectItem>
                    <SelectItem value="reversed">Reversed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={handleGenerateArray} className="w-full">
                <Shuffle className="mr-2 h-4 w-4" />
                Generate New Array
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Algorithm Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div>
                <strong>Time Complexity:</strong>
                <ul className="ml-4 mt-1 list-disc text-muted-foreground">
                  <li>Best: O(n)</li>
                  <li>Average: O(n²)</li>
                  <li>Worst: O(n²)</li>
                </ul>
              </div>
              <div>
                <strong>Space Complexity:</strong>
                <p className="text-muted-foreground">O(1)</p>
              </div>
              <div>
                <strong>Stable:</strong>
                <p className="text-muted-foreground">Yes</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
