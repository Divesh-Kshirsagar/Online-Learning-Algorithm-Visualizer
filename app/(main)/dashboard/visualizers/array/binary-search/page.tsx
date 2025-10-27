"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { ArrayVisualizer } from "@/components/visualizers/ArrayVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { binarySearchGenerator } from "@/lib/algorithms/binarySearch";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";

export default function BinarySearchPage() {
  const [arraySize, setArraySize] = useState(15);
  const [target, setTarget] = useState(8);
  const [array, setArray] = useState(() => generateSortedArray(15));

  const generatorFn = useCallback(() => binarySearchGenerator(array, target), [array, target]);
  const playback = useVisualizerPlayback({ generatorFn });

  function generateSortedArray(size: number): number[] {
    return Array.from({ length: size }, (_, i) => i + 1);
  }

  function handleGenerateNewArray() {
    const newArray = generateSortedArray(arraySize);
    setArray(newArray);
    // Set a random target within range
    setTarget(Math.floor(Math.random() * arraySize) + 1);
  }

  function handleArraySizeChange(value: number[]) {
    const newSize = value[0];
    setArraySize(newSize);
    const newArray = generateSortedArray(newSize);
    setArray(newArray);
    // Adjust target if it's out of range
    if (target > newSize) {
      setTarget(newSize);
    }
  }

  function handleTargetChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = parseInt(e.target.value);
    if (!isNaN(value)) {
      setTarget(value);
    }
  }

  function handleRandomTarget() {
    // 80% chance of picking a value in the array, 20% chance of picking a value not in array
    if (Math.random() < 0.8) {
      setTarget(Math.floor(Math.random() * arraySize) + 1);
    } else {
      // Pick a value outside the array range
      const outOfRange = Math.random() < 0.5 ? 0 : arraySize + Math.floor(Math.random() * 5) + 1;
      setTarget(outOfRange);
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Binary Search Visualizer</h1>
        <p className="text-muted-foreground">
          Watch Binary Search efficiently find elements by repeatedly dividing the search space in half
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
              <CardTitle>Search Configuration</CardTitle>
              <CardDescription>Configure the search parameters</CardDescription>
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
                <p className="text-xs text-muted-foreground">
                  Array contains values 1 to {arraySize}
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="target">Target Value</Label>
                <div className="flex gap-2">
                  <Input
                    id="target"
                    type="number"
                    value={target}
                    onChange={handleTargetChange}
                    min={0}
                    max={arraySize + 10}
                    className="flex-1"
                  />
                  <Button
                    onClick={handleRandomTarget}
                    variant="outline"
                    size="sm"
                  >
                    Random
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  {target >= 1 && target <= arraySize 
                    ? `✓ Target ${target} exists in array`
                    : `✗ Target ${target} not in array (1-${arraySize})`}
                </p>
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
                  <li>Best: O(1) - target at middle</li>
                  <li>Average: O(log n)</li>
                  <li>Worst: O(log n) - target not found</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Space Complexity:</p>
                <p className="text-muted-foreground">O(1) - iterative version</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Prerequisites:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Array must be sorted</li>
                  <li>Random access to elements required</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Characteristics:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Divide-and-conquer approach</li>
                  <li>Very efficient for large datasets</li>
                  <li>Halves search space each iteration</li>
                  <li>Only works on sorted data</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">How It Works:</p>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Start with entire array as search space</li>
                  <li>Find middle element</li>
                  <li>Compare middle with target</li>
                  <li>If equal, target found!</li>
                  <li>If target smaller, search left half</li>
                  <li>If target larger, search right half</li>
                  <li>Repeat until found or space exhausted</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
