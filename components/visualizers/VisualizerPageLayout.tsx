"use client";

import { ReactNode } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface VisualizerPageLayoutProps {
  /** Page title (e.g., "Bubble Sort") */
  title: string;
  /** Page description */
  description: string;
  /** The main visualizer component (ArrayVisualizer, GraphVisualizer, etc.) */
  visualizer: ReactNode;
  /** Current step description for display */
  stepDescription?: string;
  /** PlaybackControls component */
  controls: ReactNode;
  /** Configuration panel (array size, graph nodes, etc.) */
  configPanel: ReactNode;
  /** Algorithm info card (AlgorithmInfoCard component) */
  infoCard?: ReactNode;
  /** Additional sidebar content */
  sidebarExtra?: ReactNode;
}

/**
 * VisualizerPageLayout
 *
 * Standardized layout for all visualizer pages.
 * Provides consistent structure: title, description, visualizer + controls on left,
 * config panel + info card on right.
 *
 * TODO: Add responsive breakpoints for mobile (stack layout)
 * TODO: Add optional fullscreen mode for visualizer
 * TODO: Add breadcrumb navigation
 */
export function VisualizerPageLayout({
  title,
  description,
  visualizer,
  stepDescription = "Ready to start",
  controls,
  configPanel,
  infoCard,
  sidebarExtra,
}: VisualizerPageLayoutProps) {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        <p className="text-muted-foreground">{description}</p>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Left: Visualizer + Controls */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Visualization</CardTitle>
              <CardDescription>{stepDescription}</CardDescription>
            </CardHeader>
            <CardContent>{visualizer}</CardContent>
          </Card>

          {controls}
        </div>

        {/* Right: Config Panel + Info Card */}
        <div className="space-y-4">
          {configPanel}
          {infoCard}
          {sidebarExtra}
        </div>
      </div>
    </div>
  );
}
