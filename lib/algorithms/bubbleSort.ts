import { ArrayStep } from "@/types/visualizer";

export function* bubbleSortGenerator(initialArray: number[]): Generator<ArrayStep, void, unknown> {
  const array = [...initialArray];
  const n = array.length;

  // Initial state
  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: [],
    description: "Starting bubble sort...",
    timestamp: Date.now(),
  };

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Comparing step
      yield {
        array: [...array],
        comparing: [j, j + 1],
        swapping: [],
        sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
        description: `Comparing elements at indices ${j} and ${j + 1}: ${array[j]} vs ${array[j + 1]}`,
        timestamp: Date.now(),
      };

      if (array[j] > array[j + 1]) {
        // Swapping step - BEFORE the swap
        yield {
          array: [...array],
          comparing: [],
          swapping: [j, j + 1],
          sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
          description: `Swapping ${array[j]} and ${array[j + 1]}`,
          timestamp: Date.now(),
        };

        // Perform the actual swap
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
      }
    }
  }

  // Final sorted state
  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    description: "Array is sorted!",
    timestamp: Date.now(),
  };
}
