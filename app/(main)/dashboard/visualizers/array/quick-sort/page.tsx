"use client";

import { useState, useCallback } from "react";
import { ArrayVisualizer } from "@/components/visualizers/ArrayVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { VisualizerPageLayout } from "@/components/visualizers/VisualizerPageLayout";
import { ArrayConfigPanel, generateArray } from "@/components/visualizers/config";
import { AlgorithmInfoCard } from "@/components/visualizers/AlgorithmInfoCard";
import { quickSortGenerator } from "@/lib/algorithms/quickSort";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { getAlgorithmBySlug } from "@/lib/algorithms/registry";
import { CANVAS_SIZES } from "@/constants";

type ArrayType = "random" | "sorted" | "reversed" | "nearly-sorted";

export default function QuickSortPage() {
  const [arraySize, setArraySize] = useState(15);
  const [arrayType, setArrayType] = useState<ArrayType>("random");
  const [array, setArray] = useState(() => generateArray(15, "random"));

  const generatorFn = useCallback(() => quickSortGenerator(array), [array]);
  const playback = useVisualizerPlayback({ generatorFn });

  const metadata = getAlgorithmBySlug("quick-sort");

  function handleArraySizeChange(size: number) {
    setArraySize(size);
    setArray(generateArray(size, arrayType));
  }

  function handleArrayTypeChange(type: ArrayType) {
    setArrayType(type);
    setArray(generateArray(arraySize, type));
  }

  function handleGenerate() {
    setArray(generateArray(arraySize, arrayType));
  }

  return (
    <VisualizerPageLayout
      title="Quick Sort Visualizer"
      description="Watch Quick Sort partition and conquer the array with its divide-and-conquer strategy"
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
      configPanel={
        <ArrayConfigPanel
          arraySize={arraySize}
          arrayType={arrayType}
          onArraySizeChange={handleArraySizeChange}
          onArrayTypeChange={handleArrayTypeChange}
          onGenerate={handleGenerate}
          showNearlySorted={true}
        />
      }
      infoCard={metadata && <AlgorithmInfoCard metadata={metadata} />}
      stepDescription={
        playback.currentStepIndex < playback.totalSteps
          ? playback.currentStep?.description || "Ready to sort"
          : "Sorting complete"
      }
    />
  );
}
