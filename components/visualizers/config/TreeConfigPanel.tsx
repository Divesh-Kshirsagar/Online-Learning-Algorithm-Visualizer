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
import { RefreshCw, Trash2 } from "lucide-react";

interface TreeConfigPanelProps {
  /** Current tree size (node count) */
  treeSize: number;
  /** Current tree height */
  treeHeight: number;
  /** Value for insert operation */
  insertValue?: string;
  /** Callback when insert value changes */
  onInsertValueChange?: (value: string) => void;
  /** Value for search operation */
  searchValue?: string;
  /** Callback when search value changes */
  onSearchValueChange?: (value: string) => void;
  /** Callback to generate a new tree */
  onGenerateTree: () => void;
  /** Callback to clear the tree */
  onClearTree?: () => void;
  /** Show insert input */
  showInsert?: boolean;
  /** Show search input */
  showSearch?: boolean;
  /** Custom title */
  title?: string;
  /** Custom description */
  description?: string;
  /** Extra content to add below the buttons */
  children?: React.ReactNode;
}

/**
 * TreeConfigPanel
 *
 * Reusable configuration panel for tree-based visualizers.
 * Provides controls for tree operations and regeneration.
 *
 * TODO: Add tree type selector (balanced, random, skewed)
 * TODO: Add node value range configuration
 * TODO: Add batch insert from array
 */
export function TreeConfigPanel({
  treeSize,
  treeHeight,
  insertValue,
  onInsertValueChange,
  searchValue,
  onSearchValueChange,
  onGenerateTree,
  onClearTree,
  showInsert = true,
  showSearch = true,
  title = "Tree Configuration",
  description = "Configure the tree operations",
  children,
}: TreeConfigPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Tree Stats */}
        <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-muted/50">
          <div>
            <p className="text-xs text-muted-foreground">Nodes</p>
            <p className="text-lg font-semibold">{treeSize}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Height</p>
            <p className="text-lg font-semibold">{treeHeight}</p>
          </div>
        </div>

        {/* Insert Value Input */}
        {showInsert && onInsertValueChange && (
          <div className="space-y-2">
            <Label htmlFor="insert-value">Insert Value</Label>
            <Input
              id="insert-value"
              type="number"
              placeholder="Enter a number to insert"
              value={insertValue || ""}
              onChange={(e) => onInsertValueChange(e.target.value)}
            />
          </div>
        )}

        {/* Search Value Input */}
        {showSearch && onSearchValueChange && (
          <div className="space-y-2">
            <Label htmlFor="search-value">Search Value</Label>
            <Input
              id="search-value"
              type="number"
              placeholder="Enter a number to search"
              value={searchValue || ""}
              onChange={(e) => onSearchValueChange(e.target.value)}
            />
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button onClick={onGenerateTree} className="flex-1" variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            New Tree
          </Button>
          {onClearTree && (
            <Button onClick={onClearTree} variant="outline" size="icon">
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Extra content slot */}
        {children}
      </CardContent>
    </Card>
  );
}
