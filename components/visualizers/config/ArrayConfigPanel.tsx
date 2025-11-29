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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Shuffle } from "lucide-react";

export type ArrayType = "random" | "sorted" | "reversed" | "nearly-sorted";

interface ArrayConfigPanelProps {
  /** Current array size */
  arraySize: number;
  /** Min array size */
  minSize?: number;
  /** Max array size */
  maxSize?: number;
  /** Current array type */
  arrayType: ArrayType;
  /** Callback when array size changes */
  onArraySizeChange: (size: number) => void;
  /** Callback when array type changes */
  onArrayTypeChange: (type: ArrayType) => void;
  /** Callback when generate button clicked */
  onGenerate: () => void;
  /** Show nearly-sorted option (useful for insertion sort demos) */
  showNearlySorted?: boolean;
  /** Custom title */
  title?: string;
  /** Custom description */
  description?: string;
  /** Extra content to add below the generate button */
  children?: React.ReactNode;
}

/**
 * ArrayConfigPanel
 *
 * Reusable configuration panel for array-based visualizers.
 * Provides controls for array size, initial order, and regeneration.
 *
 * TODO: Add custom array input (comma-separated values)
 * TODO: Add preset arrays (e.g., worst case for specific algorithms)
 */
export function ArrayConfigPanel({
  arraySize,
  minSize = 5,
  maxSize = 50,
  arrayType,
  onArraySizeChange,
  onArrayTypeChange,
  onGenerate,
  showNearlySorted = false,
  title = "Array Configuration",
  description = "Configure the input array",
  children,
}: ArrayConfigPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Array Size Slider */}
        <div className="space-y-2">
          <Label htmlFor="array-size">Array Size: {arraySize}</Label>
          <Slider
            id="array-size"
            min={minSize}
            max={maxSize}
            step={1}
            value={[arraySize]}
            onValueChange={(values) => onArraySizeChange(values[0])}
            className="w-full"
          />
        </div>

        {/* Array Type Select */}
        <div className="space-y-2">
          <Label htmlFor="array-type">Initial Order</Label>
          <Select
            value={arrayType}
            onValueChange={(value) => onArrayTypeChange(value as ArrayType)}
          >
            <SelectTrigger id="array-type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="random">Random</SelectItem>
              <SelectItem value="sorted">Sorted</SelectItem>
              <SelectItem value="reversed">Reversed</SelectItem>
              {showNearlySorted && (
                <SelectItem value="nearly-sorted">Nearly Sorted</SelectItem>
              )}
            </SelectContent>
          </Select>
        </div>

        {/* Generate Button */}
        <Button onClick={onGenerate} className="w-full">
          <Shuffle className="mr-2 h-4 w-4" />
          Generate New Array
        </Button>

        {/* Extra content slot */}
        {children}
      </CardContent>
    </Card>
  );
}

/**
 * Helper function to generate arrays of different types
 */
export function generateArray(
  size: number,
  type: ArrayType
): number[] {
  const arr = Array.from({ length: size }, (_, i) => i + 1);

  switch (type) {
    case "random":
      return arr.sort(() => Math.random() - 0.5);
    case "sorted":
      return arr;
    case "reversed":
      return arr.reverse();
    case "nearly-sorted":
      // Swap a few random adjacent pairs
      const result = [...arr];
      const swaps = Math.floor(size / 5);
      for (let i = 0; i < swaps; i++) {
        const idx = Math.floor(Math.random() * (size - 1));
        [result[idx], result[idx + 1]] = [result[idx + 1], result[idx]];
      }
      return result;
    default:
      return arr;
  }
}
