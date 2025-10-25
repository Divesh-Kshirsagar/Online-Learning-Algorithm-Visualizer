"use client";

import { Play, Pause, SkipBack, SkipForward, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { PlaybackState } from "@/types/visualizer";
import { Dispatch, SetStateAction } from "react";

interface PlaybackControlsProps {
  playbackState: PlaybackState;
  currentStep: number;
  totalSteps: number;
  speed: number;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onSpeedChange: Dispatch<SetStateAction<number>>;
  onSeek: (step: number) => void;
}

export function PlaybackControls({
  playbackState,
  currentStep,
  totalSteps,
  speed,
  onPlay,
  onPause,
  onReset,
  onStepForward,
  onStepBackward,
  onSpeedChange,
  onSeek,
}: PlaybackControlsProps) {
  const isPlaying = playbackState === "playing";
  const isFinished = playbackState === "finished";
  const canStepBack = currentStep > 0;
  const canStepForward = currentStep < totalSteps - 1;

  const handleSpeedChange = (values: number[]) => {
    onSpeedChange(values[0]);
  };

  return (
    <div className="flex flex-col gap-4 p-4 border border-border rounded-lg bg-card">
      {/* Control Buttons */}
      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={onReset}
          disabled={currentStep === 0 && playbackState === "idle"}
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
          onValueChange={(values) => onSeek(values[0])}
          disabled={isPlaying}
          className="w-full"
        />
      </div>

      {/* Speed Control */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Speed</span>
          <span>{speed}x</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs">Slow</span>
          <Slider
            value={[speed]}
            min={0.5}
            max={3}
            step={0.5}
            onValueChange={handleSpeedChange}
            className="flex-1"
          />
          <span className="text-xs">Fast</span>
        </div>
      </div>
    </div>
  );
}
