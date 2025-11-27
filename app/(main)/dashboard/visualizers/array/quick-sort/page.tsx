"use client";

import { Dispatch, SetStateAction, useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrayVisualizer } from "@/components/visualizers/ArrayVisualizer";
import { Play, Pause, SkipForward, SkipBack, RotateCcw } from "lucide-react";
import { quickSortGenerator } from "@/lib/algorithms/quickSort";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";

type ArrayType = "random" | "sorted" | "reversed" | "nearly-sorted";
export type PlaybackState = "idle" | "playing" | "paused" | "finished";

export interface PlaybackControlsProps {
  playbackState: PlaybackState;
  currentStep: number;
  totalSteps: number;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onReset: () => void;
  onSpeedChange: Dispatch<SetStateAction<number>>;
  onSeek: (step: number) => void;
}

export function PlaybackControls({
  playbackState,
  currentStep,
  totalSteps,
  speed,
  onPlay,
  onPause,
  onStepForward,
  onStepBackward,
  onReset,
  onSpeedChange,
  onSeek,
}: PlaybackControlsProps) {
  const isPlaying = playbackState === "playing";
  const isFinished = playbackState === "finished";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={onReset}
          disabled={currentStep === 0 && !isFinished}
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onStepBackward}
          disabled={currentStep === 0 || isPlaying}
        >
          <SkipBack className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          onClick={isPlaying ? onPause : onPlay}
          disabled={isFinished && currentStep >= totalSteps - 1}
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onStepForward}
          disabled={currentStep >= totalSteps - 1 || isPlaying}
        >
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>
            Step {currentStep + 1} of {totalSteps}
          </span>
          <span>{Math.round((currentStep / (totalSteps - 1)) * 100)}%</span>
        </div>
        <Slider
          value={[currentStep]}
          min={0}
          max={Math.max(0, totalSteps - 1)}
          step={1}
          onValueChange={(value) => onSeek(value[0])}
          disabled={isPlaying}
        />
        
        <div className="flex justify-between text-sm text-muted-foreground pt-2">
          <span>Speed</span>
          <span>{speed}x</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Slow</span>
          <Slider
            value={[speed]}
            min={0.5}
            max={3}
            step={0.5}
            onValueChange={(value) => onSpeedChange(value[0])}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground">Fast</span>
        </div>
      </div>
    </div>
  );
}

export default function QuickSortPage() {
  const [arraySize, setArraySize] = useState(15);
  const [arrayType, setArrayType] = useState<ArrayType>("random");
  const [array, setArray] = useState(() => generateArray(15, "random"));

  const generatorFn = useCallback(() => quickSortGenerator(array), [array]);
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
        <h1 className="text-3xl font-bold tracking-tight">Quick Sort Visualizer</h1>
        <p className="text-muted-foreground">
          Watch Quick Sort partition and conquer the array with its divide-and-conquer strategy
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
                  <li>Worst: O(n²) - when pivot is always smallest/largest</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">Space Complexity:</p>
                <p className="text-muted-foreground">O(log n) - recursion stack</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Characteristics:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Divide-and-conquer algorithm</li>
                  <li>In-place sorting</li>
                  <li>Not stable (equal elements may swap)</li>
                  <li>Very efficient in practice</li>
                  <li>Cache-friendly</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-1">How It Works:</p>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Select a pivot element (last element)</li>
                  <li>Partition: move smaller elements left, larger right</li>
                  <li>Place pivot in correct position</li>
                  <li>Recursively sort left and right subarrays</li>
                  <li>Combine results (already in place)</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
