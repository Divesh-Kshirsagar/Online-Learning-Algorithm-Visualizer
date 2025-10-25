"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { PlaybackState, VisualizerStep, AlgorithmGenerator } from "@/types/visualizer";

interface UseVisualizerPlaybackProps<T extends VisualizerStep> {
  generatorFn: () => AlgorithmGenerator<T>;
  initialSpeed?: number;
}

export function useVisualizerPlayback<T extends VisualizerStep>({
  generatorFn,
  initialSpeed = 1,
}: UseVisualizerPlaybackProps<T>) {
  const [steps, setSteps] = useState<T[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [playbackState, setPlaybackState] = useState<PlaybackState>("idle");
  const [speed, setSpeed] = useState(initialSpeed);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const generatorFnRef = useRef(generatorFn);

  // Convert speed multiplier to interval delay (inverse relationship)
  // Speed 0.5x = 500ms, 1x = 250ms, 2x = 125ms, 3x = 83ms
  const getIntervalDelay = (speedMultiplier: number) => {
    return Math.floor(250 / speedMultiplier);
  };

  // Update ref when generator function changes
  useEffect(() => {
    generatorFnRef.current = generatorFn;
  }, [generatorFn]);

  // Generate all steps when generator function changes
  useEffect(() => {
    const generator = generatorFnRef.current();
    const allSteps: T[] = [];
    for (const step of generator) {
      allSteps.push(step);
    }
    setSteps(allSteps);
    setCurrentStep(0);
    setPlaybackState("idle");
  }, [generatorFn]);

  // Clear interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Handle automatic playback
  useEffect(() => {
    if (playbackState === "playing") {
      intervalRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= steps.length - 1) {
            setPlaybackState("finished");
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
            }
            return prev;
          }
          return prev + 1;
        });
      }, getIntervalDelay(speed));
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [playbackState, speed, steps.length]);

  const play = useCallback(() => {
    if (currentStep >= steps.length - 1) {
      setCurrentStep(0);
    }
    setPlaybackState("playing");
  }, [currentStep, steps.length]);

  const pause = useCallback(() => {
    setPlaybackState("paused");
  }, []);

  const reset = useCallback(() => {
    setCurrentStep(0);
    setPlaybackState("idle");
  }, []);

  const stepForward = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
      setPlaybackState("paused");
    }
  }, [currentStep, steps.length]);

  const stepBackward = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      setPlaybackState("paused");
    }
  }, [currentStep]);

  const goToStep = useCallback((step: number) => {
    if (step >= 0 && step < steps.length) {
      setCurrentStep(step);
      setPlaybackState("paused");
    }
  }, [steps.length]);

  return {
    currentStep: steps[currentStep] || steps[0],
    currentStepIndex: currentStep,
    totalSteps: steps.length,
    playbackState,
    speed,
    play,
    pause,
    reset,
    stepForward,
    stepBackward,
    setSpeed,
    goToStep,
  };
}
