"use client";

import { memo, useEffect, useRef } from "react";
import { DPStep, DPCell, Position } from "@/types/dp";

interface DPTableVisualizerProps {
  step: DPStep | null;
  stepIndex?: number;
  width?: number;
  height?: number;
  showEquation?: boolean;
  showCallStack?: boolean;
  is1D?: boolean;  // Use 1D visualization for sequence problems
}

function DPTableVisualizerComponent({
  step,
  stepIndex = 0,
  width = 800,
  height = 600,
  showEquation = true,
  showCallStack = false,
  is1D = false,
}: DPTableVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = width;
    canvas.height = height;

    // Clear canvas
    ctx.fillStyle = "#0f172a"; // slate-900
    ctx.fillRect(0, 0, width, height);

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

    // Calculate dimensions
    const table = step.table;
    if (!table || table.length === 0) return;

    const rows = table.length;
    const cols = table[0].length;
    
    // Layout configuration
    const padding = 20;
    const equationHeight = showEquation ? 80 : 0;
    const callStackHeight = showCallStack && step.recursiveCalls ? 100 : 0;
    const labelWidth = 80;
    const labelHeight = 50;
    const legendWidth = 150;
    
    const availableWidth = width - 2 * padding - labelWidth - legendWidth - 40;
    const availableHeight = height - 2 * padding - equationHeight - callStackHeight - labelHeight - 20;
    
    // Make cells bigger and more visible
    const cellWidth = Math.min(100, Math.max(60, availableWidth / cols));
    const cellHeight = Math.min(80, Math.max(50, availableHeight / rows));
    
    const tableWidth = cellWidth * cols;
    const tableHeight = cellHeight * rows;
    
    // Center the table
    const tableX = padding + labelWidth;
    const tableY = padding + labelHeight;

    // Draw column labels (if provided)
    if (step.colLabels && step.colLabels.length > 0) {
      ctx.fillStyle = "#cbd5e1"; // slate-300 (brighter)
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      
      step.colLabels.forEach((label, i) => {
        const x = tableX + i * cellWidth + cellWidth / 2;
        const y = tableY - 15; // More spacing above table
        ctx.fillText(label, x, y);
      });
    }

    // Draw row labels (if provided)
    if (step.rowLabels && step.rowLabels.length > 0) {
      ctx.fillStyle = "#cbd5e1"; // slate-300 (brighter)
      ctx.font = "bold 14px sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      
      step.rowLabels.forEach((label, i) => {
        const x = tableX - 20; // More spacing to the left
        const y = tableY + i * cellHeight + cellHeight / 2;
        ctx.fillText(label, x, y);
      });
    }

    // Helper function to get cell color
    const getCellColor = (state: DPCell["state"]): string => {
      switch (state) {
        case "empty":
          return "#1e293b"; // slate-800
        case "computing":
          return "#f59e0b"; // amber-500
        case "computed":
          return "#3b82f6"; // blue-500
        case "optimal":
          return "#10b981"; // emerald-500
        case "dependency":
          return "#8b5cf6"; // violet-500
        default:
          return "#1e293b";
      }
    };

    // Draw DP table cells
    table.forEach((row, i) => {
      row.forEach((cell, j) => {
        const x = tableX + j * cellWidth;
        const y = tableY + i * cellHeight;
        const innerPadding = 4;

        // Draw cell background with padding
        ctx.fillStyle = getCellColor(cell.state);
        ctx.fillRect(
          x + innerPadding, 
          y + innerPadding, 
          cellWidth - innerPadding * 2, 
          cellHeight - innerPadding * 2
        );

        // Draw cell border (more visible)
        ctx.strokeStyle = "#64748b"; // slate-500 (brighter border)
        ctx.lineWidth = 2;
        ctx.strokeRect(
          x + innerPadding, 
          y + innerPadding, 
          cellWidth - innerPadding * 2, 
          cellHeight - innerPadding * 2
        );

        // Draw cell value (larger font)
        if (cell.value !== null && cell.value !== undefined) {
          ctx.fillStyle = "#ffffff"; // pure white for better contrast
          ctx.font = "bold 20px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(
            String(cell.value),
            x + cellWidth / 2,
            y + cellHeight / 2
          );
        }

        // Highlight current cell (more prominent)
        if (
          step.currentCell &&
          step.currentCell.row === i &&
          step.currentCell.col === j
        ) {
          ctx.strokeStyle = "#fbbf24"; // amber-400
          ctx.lineWidth = 4;
          ctx.strokeRect(
            x + innerPadding - 2, 
            y + innerPadding - 2, 
            cellWidth - innerPadding * 2 + 4, 
            cellHeight - innerPadding * 2 + 4
          );
        }

        // Draw dependency arrows
        if (cell.fromCells && cell.fromCells.length > 0) {
          cell.fromCells.forEach((fromPos) => {
            const fromX = tableX + fromPos.col * cellWidth + cellWidth / 2;
            const fromY = tableY + fromPos.row * cellHeight + cellHeight / 2;
            const toX = x + cellWidth / 2;
            const toY = y + cellHeight / 2;

            ctx.strokeStyle = "#8b5cf6"; // violet-500
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.moveTo(fromX, fromY);
            ctx.lineTo(toX, toY);
            ctx.stroke();
            ctx.setLineDash([]);

            // Draw arrowhead
            const angle = Math.atan2(toY - fromY, toX - fromX);
            const arrowLength = 8;
            ctx.beginPath();
            ctx.moveTo(toX, toY);
            ctx.lineTo(
              toX - arrowLength * Math.cos(angle - Math.PI / 6),
              toY - arrowLength * Math.sin(angle - Math.PI / 6)
            );
            ctx.lineTo(
              toX - arrowLength * Math.cos(angle + Math.PI / 6),
              toY - arrowLength * Math.sin(angle + Math.PI / 6)
            );
            ctx.closePath();
            ctx.fillStyle = "#8b5cf6";
            ctx.fill();
          });
        }
      });
    });

    // Draw optimal path
    if (step.optimalPath && step.optimalPath.length > 1) {
      ctx.strokeStyle = "#10b981"; // emerald-500
      ctx.lineWidth = 4;
      ctx.setLineDash([]);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      ctx.beginPath();
      step.optimalPath.forEach((pos, index) => {
        const x = tableX + pos.col * cellWidth + cellWidth / 2;
        const y = tableY + pos.row * cellHeight + cellHeight / 2;
        
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      ctx.stroke();
    }

    // Draw equation (if enabled)
    if (showEquation && step.equation) {
      const equationY = tableY + tableHeight + 40;
      
      // Background box for equation
      ctx.fillStyle = "#1e293b"; // slate-800
      ctx.fillRect(padding, equationY - 30, width - 2 * padding, 70);
      
      // Equation label
      ctx.fillStyle = "#94a3b8"; // slate-400
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      ctx.fillText("Current Equation:", padding + 15, equationY - 20);
      
      // Equation value (larger, more prominent)
      ctx.fillStyle = "#fbbf24"; // amber-400
      ctx.font = "bold 16px monospace";
      ctx.fillText(step.equation, padding + 15, equationY);
    }

    // Draw decision (if available)
    if (showEquation && step.decision) {
      const decisionY = tableY + tableHeight + 75;
      
      ctx.fillStyle = "#cbd5e1"; // slate-300
      ctx.font = "14px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`${step.decision}`, padding + 15, decisionY);
    }

    // Draw recursive call stack (if enabled)
    if (showCallStack && step.recursiveCalls && step.recursiveCalls.length > 0) {
      const stackY = height - callStackHeight - padding + 10;
      
      ctx.fillStyle = "#1e293b"; // slate-800
      ctx.fillRect(padding, stackY - 10, width - 2 * padding, callStackHeight - 10);
      
      ctx.fillStyle = "#f1f5f9"; // slate-100
      ctx.font = "bold 12px monospace";
      ctx.textAlign = "left";
      ctx.fillText("Call Stack:", padding + 10, stackY + 10);
      
      ctx.font = "11px monospace";
      step.recursiveCalls.slice(-5).forEach((call, index) => {
        const indent = call.depth * 15;
        const text = `${call.functionName}(${call.parameters.join(", ")})${call.isMemoized ? " [cached]" : ""}`;
        ctx.fillStyle = call.isMemoized ? "#10b981" : "#94a3b8"; // emerald or slate
        ctx.fillText(text, padding + 20 + indent, stackY + 30 + index * 15);
      });
    }

    // Draw legend (moved to top-right, more compact)
    const legendY = padding + 15;
    const legendX = width - legendWidth - padding;
    const legendItemHeight = 28;
    const legendBoxSize = 20;

    ctx.font = "bold 13px sans-serif";
    ctx.fillStyle = "#e2e8f0"; // slate-200
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("Legend", legendX, legendY);

    const legendItems = [
      { label: "Empty", color: "#1e293b" },
      { label: "Computing", color: "#f59e0b" },
      { label: "Computed", color: "#3b82f6" },
      { label: "Optimal", color: "#10b981" },
    ];

    legendItems.forEach((item, index) => {
      const y = legendY + 25 + index * legendItemHeight;
      
      // Color box (larger)
      ctx.fillStyle = item.color;
      ctx.fillRect(legendX, y, legendBoxSize, legendBoxSize);
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2;
      ctx.strokeRect(legendX, y, legendBoxSize, legendBoxSize);
      
      // Label (larger font)
      ctx.fillStyle = "#e2e8f0"; // slate-200
      ctx.font = "12px sans-serif";
      ctx.textBaseline = "middle";
      ctx.fillText(item.label, legendX + legendBoxSize + 8, y + legendBoxSize / 2);
    });

  }, [step, stepIndex, width, height, showEquation, showCallStack, is1D]);

  return (
    <canvas
      ref={canvasRef}
      className="border border-slate-700 rounded-lg"
      style={{ maxWidth: "100%", height: "auto" }}
    />
  );
}

export const DPTableVisualizer = memo(
  DPTableVisualizerComponent,
  (prev, next) => {
    return (
      prev.stepIndex === next.stepIndex &&
      prev.width === next.width &&
      prev.height === next.height &&
      prev.showEquation === next.showEquation &&
      prev.showCallStack === next.showCallStack &&
      prev.is1D === next.is1D
    );
  }
);

DPTableVisualizer.displayName = "DPTableVisualizer";
