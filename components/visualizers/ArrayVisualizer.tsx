"use client";

import { useEffect, useRef, memo } from "react";
import { ArrayElement, ArrayStep } from "@/types/visualizer";

interface ArrayVisualizerProps {
  step: ArrayStep;
  width?: number;
  height?: number;
}

function ArrayVisualizerComponent({
  step,
  width = 800,
  height = 400,
}: ArrayVisualizerProps) {
  if (!step) return;

  const array = step.array;
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    const array = step.array;
    const n = array.length;
    const maxValue = Math.max(...array);
    const barWidth = (width - 40) / n;
    const maxBarHeight = height - 80;

    // Draw array bars
    array.forEach((value, index) => {
      const barHeight = (value / maxValue) * maxBarHeight;
      const x = 20 + index * barWidth;
      const y = height - 40 - barHeight;

      // Determine bar color based on state
      let color = "#94a3b8"; // default (slate-400)

      if (step.sorted?.includes(index)) {
        color = "#22c55e"; // sorted (green-500)
      } else if (step.comparing?.includes(index)) {
        color = "#f59e0b"; // comparing (amber-500)
      } else if (step.swapping?.includes(index)) {
        color = "#ef4444"; // swapping (red-500)
      } else if (step.pivot === index) {
        color = "#8b5cf6"; // pivot (violet-500)
      } else if (step.current === index) {
        color = "#3b82f6"; // current (blue-500)
      } else if (step.left === index || step.right === index) {
        color = "#ec4899"; // left/right pointer (pink-500)
      }

      // Draw bar
      ctx.fillStyle = color;
      ctx.fillRect(x, y, barWidth - 2, barHeight);

      // Draw value text
      ctx.fillStyle = "#1e293b"; // slate-800
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(value.toString(), x + barWidth / 2, height - 20);

      // Draw index text
      ctx.fillStyle = "#64748b"; // slate-500
      ctx.font = "10px sans-serif";
      ctx.fillText(index.toString(), x + barWidth / 2, height - 5);
    });

    // Draw auxiliary arrays if present
    if (step.auxiliaryArrays) {
      let auxY = 50;
      step.auxiliaryArrays.forEach((aux) => {
        ctx.fillStyle = "#475569"; // slate-600
        ctx.font = "12px sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(aux.label, 20, auxY - 10);

        aux.array.forEach((value, index) => {
          const x = 20 + index * barWidth;
          const isHighlighted = aux.highlights?.includes(index);

          ctx.fillStyle = isHighlighted ? "#3b82f6" : "#cbd5e1"; // blue-500 : slate-300
          ctx.fillRect(x, auxY, barWidth - 2, 20);

          ctx.fillStyle = "#1e293b";
          ctx.font = "10px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(value.toString(), x + barWidth / 2, auxY + 14);
        });

        auxY += 40;
      });
    }
  }, [step, width, height]);

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="border border-border rounded-lg bg-background"
      />
      <div className="flex flex-wrap gap-4 text-sm justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-slate-400 rounded" />
          <span>Default</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-500 rounded" />
          <span>Comparing</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded" />
          <span>Swapping</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded" />
          <span>Sorted</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-violet-500 rounded" />
          <span>Pivot</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded" />
          <span>Current</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-pink-500 rounded" />
          <span>Pointers</span>
        </div>
      </div>
    </div>
  );
}

// Memoized export - prevents unnecessary re-renders
export const ArrayVisualizer = memo(
  ArrayVisualizerComponent,
  (prev, next) => {
    return (
      prev.step?.timestamp === next.step?.timestamp &&
      prev.width === next.width &&
      prev.height === next.height
    );
  }
);

ArrayVisualizer.displayName = "ArrayVisualizer";
