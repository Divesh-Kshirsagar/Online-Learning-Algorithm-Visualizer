"use client";

import { useState, useCallback } from "react";
import { ArrayVisualizer } from "@/components/visualizers/ArrayVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { VisualizerPageLayout } from "@/components/visualizers/VisualizerPageLayout";
import { AlgorithmInfoCard } from "@/components/visualizers/AlgorithmInfoCard";
import { ArrayConfigPanel, generateArray, ArrayType } from "@/components/visualizers/config";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { bubbleSortGenerator } from "@/lib/algorithms/bubbleSort";
import { bubbleSortMetadata } from "@/lib/algorithms/metadata";

export default function BubbleSortPage() {
  const [arraySize, setArraySize] = useState(10);
  const [arrayType, setArrayType] = useState<ArrayType>("random");
  const [array, setArray] = useState<number[]>(() => generateArray(10, "random"));

  // Create generator factory function
  const generatorFn = useCallback(() => {
    return bubbleSortGenerator(array);
  }, [array]);

  // Use playback hook
  const playback = useVisualizerPlayback({ generatorFn });

  const handleGenerateArray = () => {
    playback.reset();
    setArray(generateArray(arraySize, arrayType));
  };

  return (
    <VisualizerPageLayout
      title={bubbleSortMetadata.name}
      description={bubbleSortMetadata.description}
      stepDescription={playback.currentStep?.description || "Click Play to start"}
      visualizer={
        <ArrayVisualizer 
          step={playback.currentStep}
          stepIndex={playback.currentStepIndex}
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
          onReset={playback.reset}
          onStepForward={playback.stepForward}
          onStepBackward={playback.stepBackward}
          onSpeedChange={playback.setSpeed}
          onSeek={playback.goToStep}
        />
      }
      configPanel={
        <ArrayConfigPanel
          arraySize={arraySize}
          arrayType={arrayType}
          onArraySizeChange={setArraySize}
          onArrayTypeChange={setArrayType}
          onGenerate={handleGenerateArray}
        />
      }
      infoCard={
        <AlgorithmInfoCard 
          metadata={bubbleSortMetadata}
          defaultExpanded={["complexity"]}
        />
      }
    />
  );
}
