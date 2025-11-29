"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { RotateCcw } from "lucide-react";

interface DPConfigPanelProps {
  /** Primary input value (n for Fibonacci, target for Coin Change, etc.) */
  inputValue: string;
  /** Label for the primary input */
  inputLabel?: string;
  /** Placeholder for the primary input */
  inputPlaceholder?: string;
  /** Min value for input validation */
  minValue?: number;
  /** Max value for input validation */
  maxValue?: number;
  /** Error message to display */
  error?: string;
  /** Callback when input value changes */
  onInputChange: (value: string) => void;
  /** Callback to regenerate/reset the visualization */
  onRegenerate: () => void;
  /** Secondary input (e.g., sequence for LCS, weights for Knapsack) */
  secondaryInput?: string;
  /** Label for secondary input */
  secondaryLabel?: string;
  /** Placeholder for secondary input */
  secondaryPlaceholder?: string;
  /** Callback when secondary input changes */
  onSecondaryInputChange?: (value: string) => void;
  /** Custom title */
  title?: string;
  /** Custom description */
  description?: string;
  /** Extra content to add below the regenerate button */
  children?: React.ReactNode;
}

/**
 * DPConfigPanel
 *
 * Reusable configuration panel for dynamic programming visualizers.
 * Provides inputs for problem parameters and regeneration.
 *
 * TODO: Add preset problem instances
 * TODO: Add input validation helper
 * TODO: Add array input parser for multi-value inputs
 */
export function DPConfigPanel({
  inputValue,
  inputLabel = "Input Value (n)",
  inputPlaceholder = "Enter a number",
  minValue = 0,
  maxValue = 30,
  error,
  onInputChange,
  onRegenerate,
  secondaryInput,
  secondaryLabel,
  secondaryPlaceholder,
  onSecondaryInputChange,
  title = "Problem Configuration",
  description = "Configure the DP problem parameters",
  children,
}: DPConfigPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Primary Input */}
        <div className="space-y-2">
          <Label htmlFor="dp-input">{inputLabel}</Label>
          <Input
            id="dp-input"
            type="number"
            min={minValue}
            max={maxValue}
            placeholder={inputPlaceholder}
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            className={error ? "border-destructive" : ""}
          />
          {error ? (
            <p className="text-xs text-destructive">{error}</p>
          ) : (
            <p className="text-xs text-muted-foreground">
              Valid range: {minValue} - {maxValue}
            </p>
          )}
        </div>

        {/* Secondary Input (Optional) */}
        {secondaryLabel && onSecondaryInputChange && (
          <div className="space-y-2">
            <Label htmlFor="dp-secondary">{secondaryLabel}</Label>
            <Input
              id="dp-secondary"
              placeholder={secondaryPlaceholder || "Enter values"}
              value={secondaryInput || ""}
              onChange={(e) => onSecondaryInputChange(e.target.value)}
            />
          </div>
        )}

        {/* Regenerate Button */}
        <Button
          onClick={onRegenerate}
          className="w-full"
          variant="outline"
          disabled={!!error}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset Visualization
        </Button>

        {/* Extra content slot */}
        {children}
      </CardContent>
    </Card>
  );
}

/**
 * Parse comma-separated string to number array
 * Used for DP problems with array inputs (coins, weights, etc.)
 */
export function parseNumberArray(input: string): number[] {
  return input
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s !== "")
    .map((s) => parseInt(s, 10))
    .filter((n) => !isNaN(n));
}

/**
 * Validate DP input value
 */
export function validateDPInput(
  value: string,
  min: number,
  max: number
): { valid: boolean; error?: string; num?: number } {
  if (value === "") {
    return { valid: false, error: "Please enter a value" };
  }

  const num = parseInt(value, 10);

  if (isNaN(num)) {
    return { valid: false, error: "Please enter a valid number" };
  }

  if (num < min) {
    return { valid: false, error: `Value must be at least ${min}` };
  }

  if (num > max) {
    return { valid: false, error: `Value must be at most ${max}` };
  }

  return { valid: true, num };
}
