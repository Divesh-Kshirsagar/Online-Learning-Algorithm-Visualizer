"use client";

import { Play, Pause, SkipBack, SkipForward, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { PlaybackState } from "@/types/visualizer";

interface PlaybackControlsProps {
  state: PlaybackState;
  currentStep: number;
  totalSteps: number;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onSpeedChange: (speed: number) => void;
  onStepChange: (step: number) => void;
}

export function PlaybackControls({
  state,
  currentStep,
  totalSteps,
  speed,
  onPlay,
  onPause,
  onReset,
  onStepForward,
  onStepBackward,
  onSpeedChange,
  onStepChange,
}: PlaybackControlsProps) {
  const isPlaying = state === "playing";
  const isFinished = state === "finished";
  const canStepBack = currentStep > 0;
  const canStepForward = currentStep < totalSteps - 1;

  // Convert speed (ms) to slider value (1-5, where 5 is fastest)
  const speedToSlider = (ms: number) => {
    if (ms >= 1000) return 1;
    if (ms >= 500) return 2;
    if (ms >= 250) return 3;
    if (ms >= 100) return 4;
    return 5;
  };

  // Convert slider value to speed (ms)
  const sliderToSpeed = (value: number) => {
    switch (value) {
      case 1: return 1000;
      case 2: return 500;
      case 3: return 250;
      case 4: return 100;
      case 5: return 50;
      default: return 250;
    }
  };

  const handleSpeedChange = (values: number[]) => {
    onSpeedChange(sliderToSpeed(values[0]));
  };

  return (
    <div className="flex flex-col gap-4 p-4 border border-border rounded-lg bg-card">
      {/* Control Buttons */}
      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={onReset}
          disabled={currentStep === 0 && state === "idle"}
          title="Reset"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={onStepBackward}
          disabled={!canStepBack || isPlaying}
          title="Step Backward"
        >
          <SkipBack className="h-4 w-4" />
        </Button>

        {isPlaying ? (
          <Button
            variant="default"
            size="icon"
            onClick={onPause}
            title="Pause"
          >
            <Pause className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            variant="default"
            size="icon"
            onClick={onPlay}
            disabled={isFinished}
            title="Play"
          >
            <Play className="h-4 w-4" />
          </Button>
        )}

        <Button
          variant="outline"
          size="icon"
          onClick={onStepForward}
          disabled={!canStepForward || isPlaying}
          title="Step Forward"
        >
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>

      {/* Progress Slider */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Step {currentStep + 1} of {totalSteps}</span>
          <span>{Math.round((currentStep / (totalSteps - 1)) * 100)}%</span>
        </div>
        <Slider
          value={[currentStep]}
          max={totalSteps - 1}
          step={1}
          onValueChange={(values) => onStepChange(values[0])}
          disabled={isPlaying}
          className="w-full"
        />
      </div>

      {/* Speed Control */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Speed</span>
          <span>{speed}ms</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs">Slow</span>
          <Slider
            value={[speedToSlider(speed)]}
            min={1}
            max={5}
            step={1}
            onValueChange={handleSpeedChange}
            className="flex-1"
          />
          <span className="text-xs">Fast</span>
        </div>
      </div>
    </div>
  );
}
