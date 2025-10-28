"use client";

import { useEffect, useRef } from "react";
import { TreeStep } from "@/types/tree";

interface HeapVisualizerProps {
  step: TreeStep;
  stepIndex?: number;
  width?: number;
  height?: number;
}

export function HeapVisualizer({ step, stepIndex = 0, width = 760, height = 550 }: HeapVisualizerProps) {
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

    // Draw tree structure (top section)
    const treeHeight = height - 150;
    drawTree(ctx, step, treeHeight);

    // Draw array representation (bottom section)
    if (step.arrayRepresentation) {
      drawArrayRepresentation(ctx, step.arrayRepresentation, treeHeight + 20, width);
    }
  }, [step, stepIndex, width, height]);

  return <canvas ref={canvasRef} width={width} height={height} className="border rounded" />;
}

function drawTree(ctx: CanvasRenderingContext2D, step: TreeStep, maxHeight: number) {
  const { nodes, edges, comparisonPath } = step;

  // Draw comparison path first (background)
  if (comparisonPath && comparisonPath.length >= 2) {
    ctx.strokeStyle = "rgb(16 185 129)"; // emerald-500
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 5]);

    for (let i = 0; i < comparisonPath.length - 1; i++) {
      const fromNode = nodes.find((n) => n.id === comparisonPath[i]);
      const toNode = nodes.find((n) => n.id === comparisonPath[i + 1]);

      if (fromNode && toNode) {
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.stroke();
      }
    }
    ctx.setLineDash([]);
  }

  // Draw edges
  edges.forEach((edge) => {
    const fromNode = nodes.find((n) => n.id === edge.from);
    const toNode = nodes.find((n) => n.id === edge.to);

    if (!fromNode || !toNode) return;

    ctx.strokeStyle = "rgb(100 116 139)"; // slate-500
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(fromNode.x, fromNode.y);
    ctx.lineTo(toNode.x, toNode.y);
    ctx.stroke();

    // Draw L/R labels
    const midX = (fromNode.x + toNode.x) / 2;
    const midY = (fromNode.y + toNode.y) / 2;
    ctx.fillStyle = "rgb(148 163 184)"; // slate-400
    ctx.font = "10px monospace";
    ctx.fillText(edge.type === "left" ? "L" : "R", midX - 15, midY);
  });

  // Draw nodes
  nodes.forEach((node) => {
    const radius = 20;

    // Node color based on state
    let fillColor = "rgb(71 85 105)"; // slate-600 - default
    let strokeColor = "rgb(100 116 139)"; // slate-500
    let textColor = "white";

    switch (node.state) {
      case "visiting":
        fillColor = "rgb(251 191 36)"; // amber-400
        textColor = "black";
        break;
      case "visited":
        fillColor = "rgb(100 116 139)"; // slate-500
        break;
      case "found":
        fillColor = "rgb(16 185 129)"; // emerald-500
        break;
      case "comparing":
        fillColor = "rgb(34 211 238)"; // cyan-400
        textColor = "black";
        break;
      case "inserting":
        fillColor = "rgb(59 130 246)"; // blue-500
        break;
      case "deleting":
        fillColor = "rgb(239 68 68)"; // red-500
        break;
    }

    // Draw circle
    ctx.fillStyle = fillColor;
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();

    // Draw value
    ctx.fillStyle = textColor;
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(node.value.toString(), node.x, node.y);
  });
}

function drawArrayRepresentation(
  ctx: CanvasRenderingContext2D,
  arrayElements: Array<{ value: number; index: number; state: string }>,
  startY: number,
  width: number
) {
  if (arrayElements.length === 0) return;

  const cellWidth = 50;
  const cellHeight = 40;
  const totalWidth = arrayElements.length * cellWidth;
  const startX = (width - totalWidth) / 2;

  // Draw title
  ctx.fillStyle = "rgb(148 163 184)"; // slate-400
  ctx.font = "12px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("Array Representation:", startX, startY - 10);

  arrayElements.forEach((element, idx) => {
    const x = startX + idx * cellWidth;
    const y = startY;

    // Cell color based on state
    let fillColor = "rgb(30 41 59)"; // slate-800
    let strokeColor = "rgb(100 116 139)"; // slate-500
    let textColor = "white";

    switch (element.state) {
      case "visiting":
        fillColor = "rgb(251 191 36)"; // amber-400
        textColor = "black";
        break;
      case "visited":
        fillColor = "rgb(100 116 139)"; // slate-500
        break;
      case "found":
        fillColor = "rgb(16 185 129)"; // emerald-500
        break;
      case "comparing":
        fillColor = "rgb(34 211 238)"; // cyan-400
        textColor = "black";
        break;
      case "inserting":
        fillColor = "rgb(59 130 246)"; // blue-500
        break;
      case "deleting":
        fillColor = "rgb(239 68 68)"; // red-500
        break;
    }

    // Draw cell
    ctx.fillStyle = fillColor;
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2;
    ctx.fillRect(x, y, cellWidth, cellHeight);
    ctx.strokeRect(x, y, cellWidth, cellHeight);

    // Draw value
    ctx.fillStyle = textColor;
    ctx.font = "bold 14px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(element.value.toString(), x + cellWidth / 2, y + cellHeight / 2);

    // Draw index below
    ctx.fillStyle = "rgb(148 163 184)"; // slate-400
    ctx.font = "10px monospace";
    ctx.fillText(`[${idx}]`, x + cellWidth / 2, y + cellHeight + 12);
  });
}
