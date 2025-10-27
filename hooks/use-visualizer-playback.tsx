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

  const getIntervalDelay = (speedMultiplier: number) => {
    return Math.floor(250 / speedMultiplier);
  };

  useEffect(() => {
    generatorFnRef.current = generatorFn;
  }, [generatorFn]);

  // Generate all steps when generator function changes
  useEffect(() => {
    console.log("[useVisualizerPlayback] Generating steps from algorithm");
    const generator = generatorFnRef.current();
    const allSteps: T[] = [];
    
    try {
      for (const step of generator) {
        allSteps.push(step);
      }
      console.log("[useVisualizerPlayback] ✅ Generated", allSteps.length, "steps");
      console.log("[useVisualizerPlayback] First step:", allSteps[0]);
    } catch (error) {
      console.error("[useVisualizerPlayback] ❌ Error generating steps:", error);
    }
    
    setSteps(allSteps);
    setCurrentStep(0);
    setPlaybackState("idle");
  }, [generatorFn]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (playbackState === "playing") {
      console.log("[useVisualizerPlayback] Starting playback");
      intervalRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= steps.length - 1) {
            console.log("[useVisualizerPlayback] Playback finished");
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

  const currentStepData = steps[currentStep] || null;

  console.log("[useVisualizerPlayback] Returning:", {
    currentStepIndex: currentStep,
    totalSteps: steps.length,
    hasCurrentStep: !!currentStepData,
  });

  return {
    currentStep: currentStepData,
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
