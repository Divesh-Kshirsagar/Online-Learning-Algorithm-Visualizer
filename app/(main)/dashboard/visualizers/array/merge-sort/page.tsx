"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrayVisualizer } from "@/components/visualizers/ArrayVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { mergeSortGenerator } from "@/lib/algorithms/mergeSort";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";

type ArrayType = "random" | "sorted" | "reversed" | "nearly-sorted";

export default function MergeSortPage() {
  const [arraySize, setArraySize] = useState(15);
  const [arrayType, setArrayType] = useState<ArrayType>("random");
  const [array, setArray] = useState(() => generateArray(15, "random"));

  const generatorFn = useCallback(() => mergeSortGenerator(array), [array]);
  const playback = useVisualizerPlayback({ generatorFn });

  function generateArray(size: number, type: ArrayType): number[] {
    const arr = Array.from({ length: size }, (_, i) => i + 1);

    switch (type) {
      case "random":
        // Fisher-Yates shuffle
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
      case "sorted":
        return arr;
      case "reversed":
        return arr.reverse();
      case "nearly-sorted":
        // Sorted with a few random swaps
        for (let i = 0; i < Math.floor(size / 5); i++) {
          const idx1 = Math.floor(Math.random() * size);
          const idx2 = Math.floor(Math.random() * size);
          [arr[idx1], arr[idx2]] = [arr[idx2], arr[idx1]];
        }
        return arr;
      default:
        return arr;
    }
  }

  function handleGenerateNewArray() {
    const newArray = generateArray(arraySize, arrayType);
    setArray(newArray);
  }

  function handleArraySizeChange(value: number[]) {
    const newSize = value[0];
    setArraySize(newSize);
    const newArray = generateArray(newSize, arrayType);
    setArray(newArray);
  }

  function handleArrayTypeChange(value: ArrayType) {
    setArrayType(value);
    const newArray = generateArray(arraySize, value);
    setArray(newArray);
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Merge Sort Visualizer</h1>
        <p className="text-muted-foreground">
          Watch Merge Sort divide and conquer with its stable, predictable performance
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
                  ? playback.currentStep?.description || "Ready to sort"
                  : "Sorting complete"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ArrayVisualizer
                step={playback.currentStep}
                stepIndex={playback.currentStepIndex}
                width={800}
                height={400}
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
              <CardTitle>Array Configuration</CardTitle>
              <CardDescription>Customize the array to sort</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="array-size">
                  Array Size: {arraySize}
                </Label>
                <Slider
                  id="array-size"
                  min={5}
                  max={50}
                  step={1}
                  value={[arraySize]}
                  onValueChange={handleArraySizeChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="array-type">Initial Order</Label>
                <Select value={arrayType} onValueChange={handleArrayTypeChange}>
                  <SelectTrigger id="array-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="random">Random</SelectItem>
                    <SelectItem value="sorted">Sorted</SelectItem>
                    <SelectItem value="reversed">Reversed</SelectItem>
                    <SelectItem value="nearly-sorted">Nearly Sorted</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGenerateNewArray}
                className="w-full"
                variant="outline"
              >
                Generate New Array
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
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Best: O(n log n)</li>
                  <li>Average: O(n log n)</li>
                  <li>Worst: O(n log n) - guaranteed!</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Space Complexity:</p>
                <p className="text-muted-foreground">O(n) - requires auxiliary arrays</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Characteristics:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Divide-and-conquer algorithm</li>
                  <li>Stable sort (preserves order of equal elements)</li>
                  <li>Predictable performance in all cases</li>
                  <li>Requires additional memory space</li>
                  <li>Excellent for linked lists</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">How It Works:</p>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Divide array into two halves</li>
                  <li>Recursively sort each half</li>
                  <li>Merge the two sorted halves</li>
                  <li>Compare elements from both halves</li>
                  <li>Place smaller element in result</li>
                  <li>Copy remaining elements</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
