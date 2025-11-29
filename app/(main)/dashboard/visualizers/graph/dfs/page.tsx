"use client";

import { useState, useCallback } from "react";
import { GraphVisualizer } from "@/components/visualizers/GraphVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { VisualizerPageLayout } from "@/components/visualizers/VisualizerPageLayout";
import { GraphConfigPanel } from "@/components/visualizers/config";
import { AlgorithmInfoCard } from "@/components/visualizers/AlgorithmInfoCard";
import { dfsGenerator } from "@/lib/algorithms/dfs";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { generateSampleGraph } from "@/lib/visualizers/graphHelpers";
import { getAlgorithmBySlug } from "@/lib/algorithms/registry";
import { CANVAS_SIZES } from "@/constants";

export default function DFSPage() {
  const [nodeCount, setNodeCount] = useState(8);
  const [graph, setGraph] = useState(() => generateSampleGraph(8, 760, 460));
  const [startNode, setStartNode] = useState("A");
  const [targetNode, setTargetNode] = useState<string | undefined>("H");

  const generatorFn = useCallback(
    () => dfsGenerator(graph, startNode, targetNode),
    [graph, startNode, targetNode]
  );
  const playback = useVisualizerPlayback({ generatorFn });

  const metadata = getAlgorithmBySlug("dfs");

  function handleNodeCountChange(count: number) {
    setNodeCount(count);
    const newGraph = generateSampleGraph(count, 760, 460);
    setGraph(newGraph);
    setStartNode("A");
    setTargetNode(count >= 8 ? "H" : undefined);
  }

  function handleRegenerate() {
    const newGraph = generateSampleGraph(nodeCount, 760, 460);
    setGraph(newGraph);
    setStartNode("A");
    setTargetNode(nodeCount >= 8 ? "H" : undefined);
  }

  const nodeIds = graph.nodes.map((n) => n.id);

  return (
    <VisualizerPageLayout
      title="Depth-First Search (DFS)"
      description="Watch DFS explore deeply before backtracking using a stack data structure"
      visualizer={
        <GraphVisualizer
          step={playback.currentStep}
          stepIndex={playback.currentStepIndex}
          width={CANVAS_SIZES.graph.width}
          height={CANVAS_SIZES.graph.height}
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
          startNode={startNode}
          targetNode={targetNode}
          nodeIds={nodeIds}
          onNodeCountChange={handleNodeCountChange}
          onStartNodeChange={setStartNode}
          onTargetNodeChange={setTargetNode}
          onRegenerate={handleRegenerate}
          showTargetNode={true}
        />
      }
      infoCard={metadata && <AlgorithmInfoCard metadata={metadata} />}
      stepDescription={
        playback.currentStepIndex < playback.totalSteps
          ? playback.currentStep?.description || "Ready to search"
          : "Search complete"
      }
    />
  );
}
