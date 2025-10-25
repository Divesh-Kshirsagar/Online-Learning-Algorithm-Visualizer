import { ArrayStep } from "@/types/visualizer";

/**
 * Quick Sort Algorithm Generator
 * 
 * Time Complexity: O(n log n) average, O(n²) worst case
 * Space Complexity: O(log n) due to recursion stack
 * 
 * Visualization shows:
 * - Pivot selection (typically last element)
 * - Partitioning process with left/right pointers
 * - Elements being compared to pivot
 * - Swaps during partitioning
 * - Recursive calls on subarrays
 * - Sorted elements after each partition
 */
export function* quickSortGenerator(
  initialArray: number[]
): Generator<ArrayStep, void, unknown> {
  const array = [...initialArray];
  const n = array.length;
  const sorted = new Set<number>();

  // Yield initial state
  yield {
    array: [...array],
    description: "Starting Quick Sort - Select pivot and partition",
    timestamp: Date.now(),
  };

  // Helper function to partition the array
  function* partition(
    low: number,
    high: number
  ): Generator<ArrayStep, number, unknown> {
    const pivotValue = array[high];
    const pivotIndex = high;

    // Show pivot selection
    yield {
      array: [...array],
      pivot: pivotIndex,
      sorted: Array.from(sorted),
      description: `Selected pivot: ${pivotValue} at index ${pivotIndex}`,
      timestamp: Date.now(),
    };

    let i = low - 1; // Index of smaller element

    for (let j = low; j < high; j++) {
      // Show comparison with pivot
      yield {
        array: [...array],
        comparing: [j, pivotIndex],
        pivot: pivotIndex,
        left: i + 1,
        right: j,
        sorted: Array.from(sorted),
        description: `Comparing ${array[j]} with pivot ${pivotValue}`,
        timestamp: Date.now(),
      };

      if (array[j] <= pivotValue) {
        i++;

        if (i !== j) {
          // Show swap
          yield {
            array: [...array],
            swapping: [i, j],
            pivot: pivotIndex,
            sorted: Array.from(sorted),
            description: `Swapping ${array[i]} and ${array[j]} (both ≤ pivot)`,
            timestamp: Date.now(),
          };

          // Perform swap
          [array[i], array[j]] = [array[j], array[i]];

          // Show result of swap
          yield {
            array: [...array],
            pivot: pivotIndex,
            sorted: Array.from(sorted),
            description: `Swapped: ${array[i]} and ${array[j]}`,
            timestamp: Date.now(),
          };
        }
      }
    }

    // Place pivot in correct position
    const newPivotIndex = i + 1;
    if (newPivotIndex !== pivotIndex) {
      yield {
        array: [...array],
        swapping: [newPivotIndex, pivotIndex],
        pivot: pivotIndex,
        sorted: Array.from(sorted),
        description: `Moving pivot ${pivotValue} to its final position`,
        timestamp: Date.now(),
      };

      [array[newPivotIndex], array[pivotIndex]] = [
        array[pivotIndex],
        array[newPivotIndex],
      ];
    }

    // Mark pivot as sorted
    sorted.add(newPivotIndex);

    yield {
      array: [...array],
      sorted: Array.from(sorted),
      description: `Pivot ${pivotValue} placed at index ${newPivotIndex} - now sorted`,
      timestamp: Date.now(),
    };

    return newPivotIndex;
  }

  // Recursive quick sort helper
  function* quickSortHelper(
    low: number,
    high: number
  ): Generator<ArrayStep, void, unknown> {
    if (low < high) {
      yield {
        array: [...array],
        left: low,
        right: high,
        sorted: Array.from(sorted),
        description: `Sorting subarray from index ${low} to ${high}`,
        timestamp: Date.now(),
      };

      // Partition and get pivot index
      const pivotIndex = yield* partition(low, high);

      // Recursively sort left subarray
      if (low < pivotIndex - 1) {
        yield {
          array: [...array],
          left: low,
          right: pivotIndex - 1,
          sorted: Array.from(sorted),
          description: `Recursing on left subarray (${low} to ${pivotIndex - 1})`,
          timestamp: Date.now(),
        };
        yield* quickSortHelper(low, pivotIndex - 1);
      } else if (low === pivotIndex - 1) {
        // Single element, mark as sorted
        sorted.add(low);
        yield {
          array: [...array],
          sorted: Array.from(sorted),
          description: `Element at index ${low} is now sorted`,
          timestamp: Date.now(),
        };
      }

      // Recursively sort right subarray
      if (pivotIndex + 1 < high) {
        yield {
          array: [...array],
          left: pivotIndex + 1,
          right: high,
          sorted: Array.from(sorted),
          description: `Recursing on right subarray (${pivotIndex + 1} to ${high})`,
          timestamp: Date.now(),
        };
        yield* quickSortHelper(pivotIndex + 1, high);
      } else if (pivotIndex + 1 === high) {
        // Single element, mark as sorted
        sorted.add(high);
        yield {
          array: [...array],
          sorted: Array.from(sorted),
          description: `Element at index ${high} is now sorted`,
          timestamp: Date.now(),
        };
      }
    } else if (low === high) {
      // Single element, mark as sorted
      sorted.add(low);
      yield {
        array: [...array],
        sorted: Array.from(sorted),
        description: `Element at index ${low} is now sorted`,
        timestamp: Date.now(),
      };
    }
  }

  // Start quick sort
  yield* quickSortHelper(0, n - 1);

  // Final sorted state
  yield {
    array: [...array],
    sorted: Array.from({ length: n }, (_, i) => i),
    description: "Quick Sort complete! Array is fully sorted.",
    timestamp: Date.now(),
  };
}
