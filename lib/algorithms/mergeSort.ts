import { ArrayStep } from "@/types/visualizer";

/**
 * Merge Sort Algorithm Generator
 * 
 * Time Complexity: O(n log n) in all cases
 * Space Complexity: O(n) for auxiliary arrays
 * 
 * Visualization shows:
 * - Divide phase: splitting array into halves
 * - Merge phase: combining sorted subarrays
 * - Auxiliary arrays during merge operations
 * - Comparisons between elements from left and right subarrays
 * - Final sorted array
 */
export function* mergeSortGenerator(
  initialArray: number[]
): Generator<ArrayStep, void, unknown> {
  const array = [...initialArray];
  const n = array.length;
  const sorted = new Set<number>();

  // Yield initial state
  yield {
    array: [...array],
    description: "Starting Merge Sort - Divide and conquer approach",
    timestamp: Date.now(),
  };

  // Helper function to merge two sorted subarrays
  function* merge(
    left: number,
    mid: number,
    right: number
  ): Generator<ArrayStep, void, unknown> {
    const leftArray = array.slice(left, mid + 1);
    const rightArray = array.slice(mid + 1, right + 1);

    // Show the two subarrays being merged
    yield {
      array: [...array],
      left,
      right,
      auxiliaryArrays: [
        {
          label: "Left subarray",
          array: leftArray,
          highlights: [],
        },
        {
          label: "Right subarray",
          array: rightArray,
          highlights: [],
        },
      ],
      description: `Merging subarrays: [${leftArray.join(", ")}] and [${rightArray.join(", ")}]`,
      timestamp: Date.now(),
    };

    let i = 0; // Index for left subarray
    let j = 0; // Index for right subarray
    let k = left; // Index for merged array

    // Merge the two subarrays
    while (i < leftArray.length && j < rightArray.length) {
      // Show comparison
      yield {
        array: [...array],
        comparing: [k],
        auxiliaryArrays: [
          {
            label: "Left subarray",
            array: leftArray,
            highlights: [i],
          },
          {
            label: "Right subarray",
            array: rightArray,
            highlights: [j],
          },
        ],
        description: `Comparing ${leftArray[i]} (left) with ${rightArray[j]} (right)`,
        timestamp: Date.now(),
      };

      if (leftArray[i] <= rightArray[j]) {
        array[k] = leftArray[i];
        yield {
          array: [...array],
          current: k,
          auxiliaryArrays: [
            {
              label: "Left subarray",
              array: leftArray,
              highlights: [i],
            },
            {
              label: "Right subarray",
              array: rightArray,
              highlights: [j],
            },
          ],
          description: `Placed ${leftArray[i]} from left subarray at position ${k}`,
          timestamp: Date.now(),
        };
        i++;
      } else {
        array[k] = rightArray[j];
        yield {
          array: [...array],
          current: k,
          auxiliaryArrays: [
            {
              label: "Left subarray",
              array: leftArray,
              highlights: [i],
            },
            {
              label: "Right subarray",
              array: rightArray,
              highlights: [j],
            },
          ],
          description: `Placed ${rightArray[j]} from right subarray at position ${k}`,
          timestamp: Date.now(),
        };
        j++;
      }
      k++;
    }

    // Copy remaining elements from left subarray
    while (i < leftArray.length) {
      array[k] = leftArray[i];
      yield {
        array: [...array],
        current: k,
        auxiliaryArrays: [
          {
            label: "Left subarray",
            array: leftArray,
            highlights: [i],
          },
          {
            label: "Right subarray",
            array: rightArray,
            highlights: [],
          },
        ],
        description: `Copying remaining ${leftArray[i]} from left subarray`,
        timestamp: Date.now(),
      };
      i++;
      k++;
    }

    // Copy remaining elements from right subarray
    while (j < rightArray.length) {
      array[k] = rightArray[j];
      yield {
        array: [...array],
        current: k,
        auxiliaryArrays: [
          {
            label: "Left subarray",
            array: leftArray,
            highlights: [],
          },
          {
            label: "Right subarray",
            array: rightArray,
            highlights: [j],
          },
        ],
        description: `Copying remaining ${rightArray[j]} from right subarray`,
        timestamp: Date.now(),
      };
      j++;
      k++;
    }

    // Mark merged section as sorted
    for (let idx = left; idx <= right; idx++) {
      sorted.add(idx);
    }

    yield {
      array: [...array],
      sorted: Array.from(sorted),
      description: `Merged subarray from index ${left} to ${right} is now sorted`,
      timestamp: Date.now(),
    };
  }

  // Recursive merge sort helper
  function* mergeSortHelper(
    left: number,
    right: number
  ): Generator<ArrayStep, void, unknown> {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);

      // Show divide step
      yield {
        array: [...array],
        left,
        right,
        sorted: Array.from(sorted),
        description: `Dividing array: indices ${left} to ${right} (mid: ${mid})`,
        timestamp: Date.now(),
      };

      // Sort left half
      yield* mergeSortHelper(left, mid);

      // Sort right half
      yield* mergeSortHelper(mid + 1, right);

      // Merge the sorted halves
      yield* merge(left, mid, right);
    } else if (left === right) {
      // Single element is already sorted
      sorted.add(left);
      yield {
        array: [...array],
        sorted: Array.from(sorted),
        description: `Single element at index ${left} (value: ${array[left]}) is sorted`,
        timestamp: Date.now(),
      };
    }
  }

  // Start merge sort
  yield* mergeSortHelper(0, n - 1);

  // Final sorted state
  yield {
    array: [...array],
    sorted: Array.from({ length: n }, (_, i) => i),
    description: "Merge Sort complete! Array is fully sorted.",
    timestamp: Date.now(),
  };
}
