"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { ArrayVisualizer } from "@/components/visualizers/ArrayVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { VisualizerPageLayout } from "@/components/visualizers/VisualizerPageLayout";
import { AlgorithmInfoCard } from "@/components/visualizers/AlgorithmInfoCard";
import { binarySearchGenerator } from "@/lib/algorithms/binarySearch";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { getAlgorithmBySlug } from "@/lib/algorithms/registry";
import { CANVAS_SIZES } from "@/constants";

// TODO: Create SearchConfigPanel component for binary search-specific controls
// with target value input and random target generation

export default function BinarySearchPage() {
  const [arraySize, setArraySize] = useState(15);
  const [target, setTarget] = useState(8);
  const [array, setArray] = useState(() => generateSortedArray(15));

  const generatorFn = useCallback(() => binarySearchGenerator(array, target), [array, target]);
  const playback = useVisualizerPlayback({ generatorFn });

  const metadata = getAlgorithmBySlug("binary-search");

  function generateSortedArray(size: number): number[] {
    return Array.from({ length: size }, (_, i) => i + 1);
  }

  function handleGenerateNewArray() {
    const newArray = generateSortedArray(arraySize);
    setArray(newArray);
    setTarget(Math.floor(Math.random() * arraySize) + 1);
  }

  function handleArraySizeChange(value: number[]) {
    const newSize = value[0];
    setArraySize(newSize);
    const newArray = generateSortedArray(newSize);
    setArray(newArray);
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
    if (Math.random() < 0.8) {
      setTarget(Math.floor(Math.random() * arraySize) + 1);
    } else {
      const outOfRange = Math.random() < 0.5 ? 0 : arraySize + Math.floor(Math.random() * 5) + 1;
      setTarget(outOfRange);
    }
  }

  const configPanel = (
    <Card>
      <CardHeader>
        <CardTitle>Search Configuration</CardTitle>
        <CardDescription>Configure the search parameters</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="array-size">Array Size: {arraySize}</Label>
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
            <Button onClick={handleRandomTarget} variant="outline" size="sm">
              Random
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            {target >= 1 && target <= arraySize
              ? `✓ Target ${target} exists in array`
              : `✗ Target ${target} not in array (1-${arraySize})`}
          </p>
        </div>

        <Button onClick={handleGenerateNewArray} className="w-full" variant="outline">
          Generate New Array
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <VisualizerPageLayout
      title="Binary Search Visualizer"
      description="Watch Binary Search efficiently find elements by repeatedly dividing the search space in half"
      visualizer={
        <ArrayVisualizer
          step={playback.currentStep}
          stepIndex={playback.currentStepIndex}
          width={CANVAS_SIZES.array.width}
          height={CANVAS_SIZES.array.height}
        />
      }
      controls={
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
      }
      configPanel={configPanel}
      infoCard={metadata && <AlgorithmInfoCard metadata={metadata} />}
      stepDescription={
        playback.currentStepIndex < playback.totalSteps
          ? playback.currentStep?.description || "Ready to search"
          : "Search complete"
      }
    />
  );
}
