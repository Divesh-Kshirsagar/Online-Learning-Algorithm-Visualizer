"use client";

import { useEffect, useRef, memo } from "react";
import { ArrayStep } from "@/types/visualizer";

interface ArrayVisualizerProps {
  step: ArrayStep | null;
  stepIndex?: number;
  width?: number;
  height?: number;
}

function ArrayVisualizerComponent({
  step,
  stepIndex = 0,
  width = 800,
  height = 400,
}: ArrayVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  console.log("[ArrayVisualizer] Render:", {
    hasStep: !!step,
    stepIndex,
    arrayLength: step?.array.length,
    description: step?.description?.substring(0, 50),
  });

  useEffect(() => {
    console.log("[ArrayVisualizer] useEffect triggered - stepIndex:", stepIndex);
    
    const canvas = canvasRef.current;
    if (!canvas) {
      console.error("[ArrayVisualizer] ❌ Canvas ref is null");
      return;
    }

    if (!step) {
      console.warn("[ArrayVisualizer] ❌ Step is null, clearing canvas");
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, width, height);
      }
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      console.error("[ArrayVisualizer] ❌ Could not get 2D context");
      return;
    }

    console.log("[ArrayVisualizer] ✅ Drawing step", stepIndex, "with array:", step.array);

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    const array = step.array;
    const n = array.length;

    if (n === 0) {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Empty array", width / 2, height / 2);
      return;
    }

    const maxValue = Math.max(...array);
    const barWidth = (width - 40) / n;
    const maxBarHeight = height - 80;

    // Draw bars
    array.forEach((value, index) => {
      const barHeight = (value / maxValue) * maxBarHeight;
      const x = 20 + index * barWidth;
      const y = height - 40 - barHeight;

      // Determine color based on state
      let color = "#94a3b8"; // default

      if (step.sorted?.includes(index)) {
        color = "#22c55e"; // green - sorted
      } else if (step.swapping?.includes(index)) {
        color = "#ef4444"; // red - swapping
      } else if (step.comparing?.includes(index)) {
        color = "#f59e0b"; // amber - comparing
      } else if (step.pivot === index) {
        color = "#8b5cf6"; // violet - pivot
      } else if (step.current === index) {
        color = "#3b82f6"; // blue - current
      } else if (step.left === index || step.right === index) {
        color = "#ec4899"; // pink - pointers
      }

      // Draw bar
      ctx.fillStyle = color;
      ctx.fillRect(x, y, barWidth - 2, barHeight);

      // Draw value
      ctx.fillStyle = "#f8fafc";
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(value.toString(), x + barWidth / 2, height - 20);

      // Draw index
      ctx.fillStyle = "#94a3b8";
      ctx.font = "10px sans-serif";
      ctx.fillText(index.toString(), x + barWidth / 2, height - 5);
    });

    // Draw auxiliary arrays if present (for merge sort, etc.)
    if (step.auxiliaryArrays) {
      let auxY = 50;
      step.auxiliaryArrays.forEach((aux) => {
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "12px sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(aux.label, 20, auxY - 10);

        aux.array.forEach((value, index) => {
          const x = 20 + index * barWidth;
          const isHighlighted = aux.highlights?.includes(index);

          ctx.fillStyle = isHighlighted ? "#3b82f6" : "#475569";
          ctx.fillRect(x, auxY, barWidth - 2, 20);

          ctx.fillStyle = "#f8fafc";
          ctx.font = "10px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(value.toString(), x + barWidth / 2, auxY + 14);
        });

        auxY += 40;
      });
    }

    console.log("[ArrayVisualizer] ✅ Canvas drawing complete");
  }, [step, stepIndex, width, height]);

  if (!step) {
    console.log("[ArrayVisualizer] Rendering fallback: No visualization data");
    return (
      <div className="flex items-center justify-center h-[400px] text-muted-foreground">
        No visualization data available
      </div>
    );
  }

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

export const ArrayVisualizer = memo(
  ArrayVisualizerComponent,
  (prev, next) => {
    const shouldSkip =
      prev.stepIndex === next.stepIndex &&
      prev.width === next.width &&
      prev.height === next.height;

    console.log("[ArrayVisualizer] Memo comparison:", {
      prevStepIndex: prev.stepIndex,
      nextStepIndex: next.stepIndex,
      shouldSkipRender: shouldSkip,
    });

    return shouldSkip;
  }
);

ArrayVisualizer.displayName = "ArrayVisualizer";
