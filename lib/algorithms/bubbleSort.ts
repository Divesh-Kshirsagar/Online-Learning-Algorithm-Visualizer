import { ArrayStep } from "@/types/visualizer";

/**
 * Bubble Sort Algorithm Generator
 * Yields steps showing comparisons, swaps, and sorted elements
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 */
export function* bubbleSortGenerator(initialArray: number[]): Generator<ArrayStep, void, unknown> {
  const array = [...initialArray];
  const n = array.length;

  yield {
    array: [...array],
    description: "Starting Bubble Sort",
    timestamp: Date.now(),
  };

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;

    for (let j = 0; j < n - i - 1; j++) {
      // Compare adjacent elements
      yield {
        array: [...array],
        comparing: [j, j + 1],
        sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
        description: `Comparing ${array[j]} and ${array[j + 1]}`,
        timestamp: Date.now(),
      };

      if (array[j] > array[j + 1]) {
        // Swap elements
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        swapped = true;

        yield {
          array: [...array],
          swapping: [j, j + 1],
          sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
          description: `Swapped ${array[j + 1]} and ${array[j]}`,
          timestamp: Date.now(),
        };
      }
    }

    // Mark the last element as sorted
    yield {
      array: [...array],
      sorted: Array.from({ length: i + 1 }, (_, k) => n - 1 - k),
      description: `Element ${array[n - 1 - i]} is now in its correct position`,
      timestamp: Date.now(),
    };

    // Early termination if no swaps occurred
    if (!swapped) {
      yield {
        array: [...array],
        sorted: Array.from({ length: n }, (_, k) => k),
        description: "Array is already sorted! Early termination.",
        timestamp: Date.now(),
      };
      break;
    }
  }

  // Final state - all elements sorted
  yield {
    array: [...array],
    sorted: Array.from({ length: n }, (_, k) => k),
    description: "Bubble Sort complete!",
    timestamp: Date.now(),
  };
}
