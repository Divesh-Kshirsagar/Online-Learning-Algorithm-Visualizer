"use client";

import { useEffect, useRef, memo } from "react";
import { GraphStep, GraphNode, GraphEdge } from "@/types/visualizer";

interface GraphVisualizerProps {
  step: GraphStep;
  stepIndex?: number;
  width?: number;
  height?: number;
}

function GraphVisualizerComponent({
  step,
  stepIndex = 0,
  width = 800,
  height = 500,
}: GraphVisualizerProps) {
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

    const nodes = step.nodes;
    const edges = step.edges;

    // Draw edges first (so they appear behind nodes)
    edges.forEach((edge) => {
      const fromNode = nodes.find((n) => n.id === edge.from);
      const toNode = nodes.find((n) => n.id === edge.to);

      if (!fromNode || !toNode) return;

      // Determine edge color based on state (brighter for visibility)
      let color = "#475569"; // default (slate-600)
      let width = 2;

      if (edge.state === "exploring") {
        color = "#fbbf24"; // amber-400 (brighter)
        width = 3;
      } else if (edge.state === "visited") {
        color = "#64748b"; // slate-500
      } else if (edge.state === "path") {
        color = "#34d399"; // emerald-400 (brighter green)          
        width = 4;
      }

      // Draw edge line
      ctx.beginPath();
      ctx.moveTo(fromNode.x, fromNode.y);
      ctx.lineTo(toNode.x, toNode.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();

      // Draw arrow head for directed graphs
      const angle = Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);
      const arrowLength = 15;
      const arrowWidth = 8;
      
      // Calculate point on circle (25px radius from center)
      const nodeRadius = 25;
      const arrowX = toNode.x - nodeRadius * Math.cos(angle);
      const arrowY = toNode.y - nodeRadius * Math.sin(angle);

      ctx.beginPath();
      ctx.moveTo(arrowX, arrowY);
      ctx.lineTo(
        arrowX - arrowLength * Math.cos(angle - Math.PI / 6),
        arrowY - arrowLength * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        arrowX - arrowLength * Math.cos(angle + Math.PI / 6),
        arrowY - arrowLength * Math.sin(angle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();

      // Draw edge weight if present
      if (edge.weight !== undefined) {
        const midX = (fromNode.x + toNode.x) / 2;
        const midY = (fromNode.y + toNode.y) / 2;

        // Draw weight background
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(midX, midY, 12, 0, 2 * Math.PI);
        ctx.fill();

        // Draw weight text
        ctx.fillStyle = "#1e293b";
        ctx.font = "bold 12px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(edge.weight.toString(), midX, midY);
      }
    });

    // Draw nodes
    nodes.forEach((node) => {
      const radius = 25;

      // Determine node color based on state (brighter colors for dark background)
      let fillColor = "#475569"; // default (slate-600 - darker gray)
      let strokeColor = "#cbd5e1"; // slate-300
      let textColor = "#ffffff";

      if (node.state === "start") {
        fillColor = "#3b82f6"; // blue-500
        textColor = "#ffffff";
        strokeColor = "#60a5fa"; // blue-400
      } else if (node.state === "end") {
        fillColor = "#ef4444"; // red-500
        textColor = "#ffffff";
        strokeColor = "#f87171"; // red-400
      } else if (node.state === "visiting") {
        fillColor = "#f59e0b"; // amber-500
        textColor = "#000000";
        strokeColor = "#fbbf24"; // amber-400
      } else if (node.state === "visited") {
        fillColor = "#64748b"; // slate-500
        textColor = "#ffffff";
        strokeColor = "#94a3b8"; // slate-400
      } else if (node.state === "path") {
        fillColor = "#10b981"; // emerald-500 (brighter green)
        textColor = "#ffffff";
        strokeColor = "#34d399"; // emerald-400
      }

      // Draw node circle
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = fillColor;
      ctx.fill();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Draw node ID
      ctx.fillStyle = textColor;
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(node.id, node.x, node.y);

      // Draw distance if present
      if (node.distance !== undefined && node.distance !== Infinity) {
        ctx.fillStyle = "#1e293b";
        ctx.font = "10px sans-serif";
        ctx.fillText(`d:${node.distance}`, node.x, node.y + radius + 12);
      }
    });

  }, [step, stepIndex, width, height]);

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
      
      {/* Operation History - Queue/Stack */}
      {((step?.queue && step.queue.length > 0) || (step?.stack && step.stack.length > 0)) && (
        <div className="w-full border border-border rounded-lg bg-background p-4">
          <h3 className="text-sm font-semibold mb-2">
            {step?.queue ? "Queue Operations (FIFO)" : "Stack Operations (LIFO)"}
          </h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {(step?.queue || step?.stack)?.map((item, index) => (
              <div
                key={index}
                className={`flex-shrink-0 px-3 py-2 rounded ${
                  step?.queue ? "bg-blue-500" : "bg-purple-500"
                } text-white font-bold text-sm min-w-[40px] text-center`}
              >
                {item}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {step?.queue 
              ? `Current queue state: ${step.queue.length} node(s) waiting to be processed`
              : `Current stack state: ${step.stack?.length || 0} node(s) to explore`
            }
          </p>
        </div>
      )}
      <div className="flex flex-wrap gap-4 text-sm justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-slate-600 rounded-full border-2 border-slate-300" />
          <span>Default</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-blue-400" />
          <span>Start</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-red-400" />
          <span>End/Target</span>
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
          <span>Path</span>
        </div>
      </div>
    </div>
  );
}

// Memoized export - optimized performance
export const GraphVisualizer = memo(
  GraphVisualizerComponent,
  (prev, next) => {
    return (
      prev.stepIndex === next.stepIndex &&
      prev.width === next.width &&
      prev.height === next.height
    );
  }
);

GraphVisualizer.displayName = "GraphVisualizer";
