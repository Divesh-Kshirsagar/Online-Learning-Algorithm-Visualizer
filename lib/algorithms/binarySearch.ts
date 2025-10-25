import { ArrayStep } from "@/types/visualizer";

/**
 * Binary Search Algorithm Generator
 * 
 * Time Complexity: O(log n)
 * Space Complexity: O(1) - iterative version
 * 
 * Prerequisite: Array must be sorted
 * 
 * Visualization shows:
 * - Search space (left and right pointers)
 * - Middle element selection
 * - Comparison with target value
 * - Search space reduction
 * - Target found or not found result
 */
export function* binarySearchGenerator(
  initialArray: number[],
  target: number
): Generator<ArrayStep, void, unknown> {
  const array = [...initialArray];
  const n = array.length;

  // Yield initial state
  yield {
    array: [...array],
    description: `Starting Binary Search for target: ${target}`,
    timestamp: Date.now(),
  };

  let left = 0;
  let right = n - 1;

  // Show initial search space
  yield {
    array: [...array],
    left,
    right,
    description: `Search space: indices ${left} to ${right} (values: ${array[left]} to ${array[right]})`,
    timestamp: Date.now(),
  };

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    // Show middle element selection
    yield {
      array: [...array],
      left,
      right,
      current: mid,
      description: `Checking middle element at index ${mid} (value: ${array[mid]})`,
      timestamp: Date.now(),
    };

    // Compare with target
    yield {
      array: [...array],
      left,
      right,
      comparing: [mid],
      description: `Comparing ${array[mid]} with target ${target}`,
      timestamp: Date.now(),
    };

    if (array[mid] === target) {
      // Target found!
      yield {
        array: [...array],
        sorted: [mid],
        description: `✓ Target ${target} found at index ${mid}!`,
        timestamp: Date.now(),
      };
      return;
    } else if (array[mid] < target) {
      // Target is in the right half
      yield {
        array: [...array],
        left,
        right,
        current: mid,
        description: `${array[mid]} < ${target}, searching right half`,
        timestamp: Date.now(),
      };
      
      left = mid + 1;

      if (left <= right) {
        yield {
          array: [...array],
          left,
          right,
          description: `New search space: indices ${left} to ${right}`,
          timestamp: Date.now(),
        };
      }
    } else {
      // Target is in the left half
      yield {
        array: [...array],
        left,
        right,
        current: mid,
        description: `${array[mid]} > ${target}, searching left half`,
        timestamp: Date.now(),
      };
      
      right = mid - 1;

      if (left <= right) {
        yield {
          array: [...array],
          left,
          right,
          description: `New search space: indices ${left} to ${right}`,
          timestamp: Date.now(),
        };
      }
    }
  }

  // Target not found
  yield {
    array: [...array],
    description: `✗ Target ${target} not found in the array`,
    timestamp: Date.now(),
  };
}
