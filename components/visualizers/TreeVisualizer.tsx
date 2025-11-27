"use client";

import { useEffect, useRef, memo } from "react";
import { TreeStep, TreeNode, TreeEdge } from "@/types/tree";
import { calculateTreeLayout } from "@/lib/visualizers/treeHelpers";

interface TreeVisualizerProps {
  step: TreeStep;
  stepIndex?: number;
  width?: number;
  height?: number;
  zoom?: number;
}

function TreeVisualizerComponent({
  step,
  stepIndex = 0,
  width = 800,
  height = 500,
  zoom = 1,
}: TreeVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    if (!step) {
      ctx.fillStyle = "#64748b";
      ctx.font = "20px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Click Play to Start Visualization", width / 2, height / 2 - 20);
      
      ctx.fillStyle = "#94a3b8";
      ctx.font = "14px sans-serif";
      ctx.fillText("Use the controls below to begin", width / 2, height / 2 + 10);
      return;
    }

    // Calculate layout positions
    const layoutNodes = calculateTreeLayout(step.nodes, step.edges, step.root, width, height);
    
    // Draw comparison path first (so it appears behind everything)
    if (step.comparisonPath && step.comparisonPath.length > 0) {
      drawComparisonPath(ctx, layoutNodes, step.comparisonPath);
    }
    
    // Draw edges (so they appear behind nodes)
    drawEdges(ctx, layoutNodes, step.edges);
    
    // Draw nodes on top
    drawNodes(ctx, layoutNodes);

    // Draw rotation indicator if present
    if (step.rotationType) {
      drawRotationIndicator(ctx, step.rotationType);
    }
  }, [step, stepIndex, width, height, zoom]);

  function drawEdges(ctx: CanvasRenderingContext2D, nodes: TreeNode[], edges: TreeEdge[]) {
    edges.forEach(edge => {
      const fromNode = nodes.find(n => n.id === edge.from);
      const toNode = nodes.find(n => n.id === edge.to);

      if (!fromNode || !toNode) return;

      let color = "#475569"; // slate-600
      let lineWidth = 2;

      if (edge.state === "highlighted") {
        color = "#10b981"; // emerald-500
        lineWidth = 3;
      } else if (edge.state === "rotating") {
        color = "#f59e0b"; // amber-500
        lineWidth = 3;
      }

      ctx.beginPath();
      ctx.moveTo(fromNode.x, fromNode.y);
      ctx.lineTo(toNode.x, toNode.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.stroke();

      // Draw edge label (L/R)
      const midX = (fromNode.x + toNode.x) / 2;
      const midY = (fromNode.y + toNode.y) / 2;
      ctx.fillStyle = "#64748b";
      ctx.font = "10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(edge.type === "left" ? "L" : "R", midX, midY);
    });
  }

  function drawNodes(ctx: CanvasRenderingContext2D, nodes: TreeNode[]) {
    const radius = 25;

    nodes.forEach(node => {
      let fillColor = "#475569"; // default (slate-600)
      let strokeColor = "#cbd5e1"; // slate-300
      let textColor = "#ffffff";

      if (node.state === "visiting") {
        fillColor = "#f59e0b"; // amber-500
        textColor = "#000000";
        strokeColor = "#fbbf24"; // amber-400
      } else if (node.state === "visited") {
        fillColor = "#64748b"; // slate-500
        textColor = "#ffffff";
        strokeColor = "#94a3b8"; // slate-400
      } else if (node.state === "found") {
        fillColor = "#10b981"; // emerald-500
        textColor = "#ffffff";
        strokeColor = "#34d399"; // emerald-400
      } else if (node.state === "inserting") {
        fillColor = "#3b82f6"; // blue-500
        textColor = "#ffffff";
        strokeColor = "#60a5fa"; // blue-400
      } else if (node.state === "deleting") {
        fillColor = "#ef4444"; // red-500
        textColor = "#ffffff";
        strokeColor = "#f87171"; // red-400
      } else if (node.state === "rotating") {
        fillColor = "#8b5cf6"; // violet-500
        textColor = "#ffffff";
        strokeColor = "#a78bfa"; // violet-400
      } else if (node.state === "comparing") {
        fillColor = "#06b6d4"; // cyan-500
        textColor = "#ffffff";
        strokeColor = "#22d3ee"; // cyan-400
      }

      // Draw node circle
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = fillColor;
      ctx.fill();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Draw node value
      ctx.fillStyle = textColor;
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(node.value.toString(), node.x, node.y);

      // Draw height/balance factor for AVL trees
      if (node.height !== undefined || node.balanceFactor !== undefined) {
        ctx.fillStyle = "#1e293b";
        ctx.font = "9px sans-serif";
        let extraInfo = "";
        if (node.height !== undefined) extraInfo += `h:${node.height}`;
        if (node.balanceFactor !== undefined) {
          if (extraInfo) extraInfo += " ";
          extraInfo += `bf:${node.balanceFactor > 0 ? "+" : ""}${node.balanceFactor}`;
        }
        ctx.fillText(extraInfo, node.x, node.y + radius + 12);
      }
    });
  }

  function drawComparisonPath(ctx: CanvasRenderingContext2D, nodes: TreeNode[], path: string[]) {
    ctx.strokeStyle = "#10b981"; // emerald-500
    ctx.lineWidth = 4;
    ctx.setLineDash([5, 5]);

    for (let i = 0; i < path.length - 1; i++) {
      const fromNode = nodes.find(n => n.id === path[i]);
      const toNode = nodes.find(n => n.id === path[i + 1]);

      if (fromNode && toNode) {
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.stroke();
      }
    }

    ctx.setLineDash([]);
  }

  function drawRotationIndicator(ctx: CanvasRenderingContext2D, rotationType: string) {
    ctx.fillStyle = "#8b5cf6";
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`Rotation: ${rotationType.toUpperCase()}`, 20, 30);
  }

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="w-full flex items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          className="border border-border rounded-lg bg-background max-w-full h-auto"
          style={{ width: '100%', height: 'auto', maxWidth: `${width}px` }}
        />
      </div>
      
      {/* Current operation info */}
      {step?.currentValue !== undefined && (
        <div className="w-full border border-border rounded-lg bg-background p-3">
          <p className="text-sm">
            <span className="font-semibold">Current Value:</span> {step.currentValue}
          </p>
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-sm justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-slate-600 rounded-full border-2 border-slate-300" />
          <span>Default</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-cyan-500 rounded-full border-2 border-cyan-400" />
          <span>Comparing</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-500 rounded-full border-2 border-amber-400" />
          <span>Visiting</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-slate-500 rounded-full border-2 border-slate-400" />
          <span>Visited</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-emerald-500 rounded-full border-2 border-emerald-400" />
          <span>Found</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-blue-400" />
          <span>Inserting</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-red-400" />
          <span>Deleting</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-violet-500 rounded-full border-2 border-violet-400" />
          <span>Rotating</span>
        </div>
      </div>
    </div>
  );
}

// Memoized export - only re-render when step changes
export const TreeVisualizer = memo(
  TreeVisualizerComponent,
  (prev, next) => {
    // Custom comparison - only re-render if these actually changed
    return (
      prev.stepIndex === next.stepIndex &&
      prev.width === next.width &&
      prev.height === next.height &&
      prev.zoom === next.zoom
    );
  }
);

TreeVisualizer.displayName = "TreeVisualizer";
