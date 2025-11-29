"use client";

import { useState, useCallback } from "react";
import { GraphVisualizer } from "@/components/visualizers/GraphVisualizer";
import { PlaybackControls } from "@/components/visualizers/PlaybackControls";
import { VisualizerPageLayout } from "@/components/visualizers/VisualizerPageLayout";
import { GraphConfigPanel } from "@/components/visualizers/config";
import { AlgorithmInfoCard } from "@/components/visualizers/AlgorithmInfoCard";
import { dijkstraGenerator } from "@/lib/algorithms/dijkstra";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { generateWeightedGraph } from "@/lib/visualizers/graphHelpers";
import { getAlgorithmBySlug } from "@/lib/algorithms/registry";
import { CANVAS_SIZES } from "@/constants";

export default function DijkstraPage() {
  const [nodeCount, setNodeCount] = useState(8);
  const [graph, setGraph] = useState(() => generateWeightedGraph(8, 760, 460));
  const [startNode, setStartNode] = useState("A");
  const [targetNode, setTargetNode] = useState("H");

  const generatorFn = useCallback(
    () => dijkstraGenerator(graph, startNode, targetNode),
    [graph, startNode, targetNode]
  );
  const playback = useVisualizerPlayback({ generatorFn });

  const metadata = getAlgorithmBySlug("dijkstra");

  function handleNodeCountChange(count: number) {
    setNodeCount(count);
    const newGraph = generateWeightedGraph(count, 760, 460);
    setGraph(newGraph);
    setStartNode("A");
    setTargetNode(count >= 8 ? "H" : "A");
  }

  function handleRegenerate() {
    const newGraph = generateWeightedGraph(nodeCount, 760, 460);
    setGraph(newGraph);
    setStartNode("A");
    setTargetNode(nodeCount >= 8 ? "H" : "A");
  }

  const nodeIds = graph.nodes.map((n) => n.id);

  return (
    <VisualizerPageLayout
      title="Dijkstra's Algorithm"
      description="Find the shortest path in weighted graphs using greedy approach with priority queue"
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
          onTargetNodeChange={(val) => setTargetNode(val || "A")}
          onRegenerate={handleRegenerate}
          showTargetNode={true}
          title="Graph Configuration"
          description="Configure the shortest path search"
        />
      }
      infoCard={metadata && <AlgorithmInfoCard metadata={metadata} />}
      stepDescription={
        playback.currentStepIndex < playback.totalSteps
          ? playback.currentStep?.description || "Ready to find shortest path"
          : "Search complete"
      }
    />
  );
}
