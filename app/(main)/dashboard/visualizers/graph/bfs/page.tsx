"use client";

import { useState, useCallback } from "react";
import { GraphVisualizer } from "@/components/visualizers/GraphVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { VisualizerPageLayout } from "@/components/visualizers/VisualizerPageLayout";
import { AlgorithmInfoCard } from "@/components/visualizers/AlgorithmInfoCard";
import { GraphConfigPanel } from "@/components/visualizers/config";
import { bfsGenerator } from "@/lib/algorithms/bfs";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { generateSampleGraph } from "@/lib/visualizers/graphHelpers";
import { bfsMetadata } from "@/lib/algorithms/metadata";

export default function BFSPage() {
  const [nodeCount, setNodeCount] = useState(8);
  const [graph, setGraph] = useState(() => generateSampleGraph(8, 760, 460));
  const [startNode, setStartNode] = useState("A");
  const [targetNode, setTargetNode] = useState<string | undefined>("H");

  const generatorFn = useCallback(
    () => bfsGenerator(graph, startNode, targetNode),
    [graph, startNode, targetNode]
  );
  const playback = useVisualizerPlayback({ generatorFn });

  const nodeIds = graph.nodes.map((n) => n.id);

  function handleNodeCountChange(count: number) {
    setNodeCount(count);
    const newGraph = generateSampleGraph(count, 760, 460);
    setGraph(newGraph);
    setStartNode("A");
    setTargetNode(count >= 8 ? "H" : undefined);
  }

  function handleRegenerateGraph() {
    const newGraph = generateSampleGraph(nodeCount, 760, 460);
    setGraph(newGraph);
    setStartNode("A");
    setTargetNode(nodeCount >= 8 ? "H" : undefined);
    playback.reset();
  }

  return (
    <VisualizerPageLayout
      title={bfsMetadata.name}
      description={bfsMetadata.description}
      stepDescription={playback.currentStep?.description || "Click Play to start"}
      visualizer={
        <GraphVisualizer
          step={playback.currentStep}
          stepIndex={playback.currentStepIndex}
          width={800}
          height={500}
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
        <GraphConfigPanel
          nodeCount={nodeCount}
          nodeIds={nodeIds}
          startNode={startNode}
          targetNode={targetNode}
          onNodeCountChange={handleNodeCountChange}
          onStartNodeChange={setStartNode}
          onTargetNodeChange={setTargetNode}
          onRegenerate={handleRegenerateGraph}
        />
      }
      infoCard={
        <AlgorithmInfoCard
          metadata={bfsMetadata}
          defaultExpanded={["complexity"]}
        />
      }
    />
  );
}
