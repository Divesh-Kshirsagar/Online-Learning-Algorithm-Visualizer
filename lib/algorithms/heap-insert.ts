import { TreeStep, TreeNode, TreeEdge } from "@/types/tree";

/**
 * Min-Heap Insert with Bubble Up (Heapify Up)
 * 
 * Time Complexity: O(log n) - height of the heap
 * Space Complexity: O(1) - in-place operation
 * 
 * Visualization shows:
 * - Array representation at bottom
 * - Tree structure above
 * - Bubble-up process
 * - Parent-child comparisons
 */
export function* heapInsertGenerator(
  initialArray: number[],
  valueToInsert: number,
  isMinHeap: boolean = true,
  width: number = 760,
  height: number = 400
): Generator<TreeStep, void, unknown> {
  const array = [...initialArray, valueToInsert];
  const compare = isMinHeap
    ? (a: number, b: number) => a < b
    : (a: number, b: number) => a > b;
  const heapType = isMinHeap ? "Min-Heap" : "Max-Heap";

  yield {
    nodes: arrayToTree(array, height - 150),
    edges: arrayToEdges(array),
    description: `Inserting ${valueToInsert} into ${heapType}. Adding to end of array.`,
    timestamp: Date.now(),
    arrayRepresentation: array.map((val, idx) => ({
      value: val,
      index: idx,
      state: idx === array.length - 1 ? "inserting" : "default",
    })),
  };

  let currentIndex = array.length - 1;

  while (currentIndex > 0) {
    const parentIndex = Math.floor((currentIndex - 1) / 2);
    const currentValue = array[currentIndex];
    const parentValue = array[parentIndex];

    // Highlight nodes being compared
    const nodes = arrayToTree(array, height - 150);
    nodes[currentIndex].state = "comparing";
    nodes[parentIndex].state = "comparing";

    yield {
      nodes,
      edges: arrayToEdges(array),
      description: `Comparing ${currentValue} at index ${currentIndex} with parent ${parentValue} at index ${parentIndex}`,
      timestamp: Date.now(),
      arrayRepresentation: array.map((val, idx) => ({
        value: val,
        index: idx,
        state: idx === currentIndex || idx === parentIndex ? "comparing" : "default",
      })),
      comparisonPath: [nodes[parentIndex].id, nodes[currentIndex].id],
    };

    // Check heap property
    if (compare(currentValue, parentValue)) {
      // Need to swap
      [array[currentIndex], array[parentIndex]] = [array[parentIndex], array[currentIndex]];

      const nodesAfterSwap = arrayToTree(array, height - 150);
      nodesAfterSwap[parentIndex].state = "visiting";
      nodesAfterSwap[currentIndex].state = "visited";

      yield {
        nodes: nodesAfterSwap,
        edges: arrayToEdges(array),
        description: `${isMinHeap ? '✓' : '✓'} Swapping ${currentValue} with ${parentValue}. Bubble up continues.`,
        timestamp: Date.now(),
        arrayRepresentation: array.map((val, idx) => ({
          value: val,
          index: idx,
          state: idx === currentIndex || idx === parentIndex ? "visiting" : "default",
        })),
      };

      currentIndex = parentIndex;
    } else {
      // Heap property satisfied
      const nodesFinal = arrayToTree(array, height - 150);
      nodesFinal[currentIndex].state = "found";

      yield {
        nodes: nodesFinal,
        edges: arrayToEdges(array),
        description: `✓ Heap property satisfied. ${currentValue} is in correct position.`,
        timestamp: Date.now(),
        arrayRepresentation: array.map((val, idx) => ({
          value: val,
          index: idx,
          state: idx === currentIndex ? "found" : "default",
        })),
      };
      break;
    }
  }

  // Final state
  const finalNodes = arrayToTree(array, height - 150);
  finalNodes.forEach(n => (n.state = "default"));

  yield {
    nodes: finalNodes,
    edges: arrayToEdges(array),
    description: `✓ Successfully inserted ${valueToInsert}. ${heapType} property maintained.`,
    timestamp: Date.now(),
    arrayRepresentation: array.map((val, idx) => ({
      value: val,
      index: idx,
      state: "default",
    })),
  };
}

/**
 * Heap Extract Min/Max with Bubble Down (Heapify Down)
 * 
 * Time Complexity: O(log n)
 * Space Complexity: O(1)
 */
export function* heapExtractGenerator(
  initialArray: number[],
  isMinHeap: boolean = true,
  width: number = 760,
  height: number = 400
): Generator<TreeStep, void, unknown> {
  if (initialArray.length === 0) {
    yield {
      nodes: [],
      edges: [],
      description: "Heap is empty. Cannot extract.",
      timestamp: Date.now(),
      arrayRepresentation: [],
    };
    return;
  }

  const array = [...initialArray];
  const compare = isMinHeap
    ? (a: number, b: number) => a < b
    : (a: number, b: number) => a > b;
  const heapType = isMinHeap ? "Min-Heap" : "Max-Heap";
  const extractedValue = array[0];

  // Show root being extracted
  const initialNodes = arrayToTree(array, height - 150);
  initialNodes[0].state = "deleting";

  yield {
    nodes: initialNodes,
    edges: arrayToEdges(array),
    description: `Extracting ${isMinHeap ? 'minimum' : 'maximum'} value: ${extractedValue}`,
    timestamp: Date.now(),
    arrayRepresentation: array.map((val, idx) => ({
      value: val,
      index: idx,
      state: idx === 0 ? "deleting" : "default",
    })),
  };

  // Replace root with last element
  array[0] = array[array.length - 1];
  array.pop();

  if (array.length === 0) {
    yield {
      nodes: [],
      edges: [],
      description: `✓ Extracted ${extractedValue}. Heap is now empty.`,
      timestamp: Date.now(),
      arrayRepresentation: [],
    };
    return;
  }

  const afterReplaceNodes = arrayToTree(array, height - 150);
  afterReplaceNodes[0].state = "inserting";

  yield {
    nodes: afterReplaceNodes,
    edges: arrayToEdges(array),
    description: `Moved last element ${array[0]} to root. Now bubble down to restore heap property.`,
    timestamp: Date.now(),
    arrayRepresentation: array.map((val, idx) => ({
      value: val,
      index: idx,
      state: idx === 0 ? "inserting" : "default",
    })),
  };

  // Bubble down
  let currentIndex = 0;

  while (true) {
    const leftChildIndex = 2 * currentIndex + 1;
    const rightChildIndex = 2 * currentIndex + 2;
    let targetIndex = currentIndex;

    // Find smallest/largest among current, left, right
    if (leftChildIndex < array.length && compare(array[leftChildIndex], array[targetIndex])) {
      targetIndex = leftChildIndex;
    }
    if (rightChildIndex < array.length && compare(array[rightChildIndex], array[targetIndex])) {
      targetIndex = rightChildIndex;
    }

    // Highlight comparisons
    const nodes = arrayToTree(array, height - 150);
    nodes[currentIndex].state = "comparing";
    if (leftChildIndex < array.length) nodes[leftChildIndex].state = "comparing";
    if (rightChildIndex < array.length) nodes[rightChildIndex].state = "comparing";

    const comparisonPath: string[] = [nodes[currentIndex].id];
    if (leftChildIndex < array.length) comparisonPath.push(nodes[leftChildIndex].id);
    if (rightChildIndex < array.length) comparisonPath.push(nodes[rightChildIndex].id);

    yield {
      nodes,
      edges: arrayToEdges(array),
      description: `Comparing ${array[currentIndex]} at index ${currentIndex} with children`,
      timestamp: Date.now(),
      arrayRepresentation: array.map((val, idx) => ({
        value: val,
        index: idx,
        state: idx === currentIndex || idx === leftChildIndex || idx === rightChildIndex
          ? "comparing"
          : "default",
      })),
      comparisonPath,
    };

    if (targetIndex === currentIndex) {
      // Heap property satisfied
      const nodesFinal = arrayToTree(array, height - 150);
      nodesFinal[currentIndex].state = "found";

      yield {
        nodes: nodesFinal,
        edges: arrayToEdges(array),
        description: `✓ Heap property satisfied. ${array[currentIndex]} is in correct position.`,
        timestamp: Date.now(),
        arrayRepresentation: array.map((val, idx) => ({
          value: val,
          index: idx,
          state: idx === currentIndex ? "found" : "default",
        })),
      };
      break;
    }

    // Need to swap
    const currentValue = array[currentIndex];
    const targetValue = array[targetIndex];
    [array[currentIndex], array[targetIndex]] = [array[targetIndex], array[currentIndex]];

    const nodesAfterSwap = arrayToTree(array, height - 150);
    nodesAfterSwap[currentIndex].state = "visited";
    nodesAfterSwap[targetIndex].state = "visiting";

    yield {
      nodes: nodesAfterSwap,
      edges: arrayToEdges(array),
      description: `Swapping ${currentValue} with ${targetValue}. Bubble down continues.`,
      timestamp: Date.now(),
      arrayRepresentation: array.map((val, idx) => ({
        value: val,
        index: idx,
        state: idx === currentIndex || idx === targetIndex ? "visiting" : "default",
      })),
    };

    currentIndex = targetIndex;
  }

  // Final state
  const finalNodes = arrayToTree(array, height - 150);
  finalNodes.forEach(n => (n.state = "default"));

  yield {
    nodes: finalNodes,
    edges: arrayToEdges(array),
    description: `✓ Successfully extracted ${extractedValue}. ${heapType} property maintained.`,
    timestamp: Date.now(),
    arrayRepresentation: array.map((val, idx) => ({
      value: val,
      index: idx,
      state: "default",
    })),
  };
}

// Helper functions
function arrayToTree(array: number[], treeHeight: number): TreeNode[] {
  return array.map((value, index) => {
    const level = Math.floor(Math.log2(index + 1));
    const positionInLevel = index - (Math.pow(2, level) - 1);
    const nodesInLevel = Math.pow(2, level);
    
    // Calculate x position
    const levelWidth = 760;
    const spacing = levelWidth / (nodesInLevel + 1);
    const x = spacing * (positionInLevel + 1);
    
    // Calculate y position
    const y = 40 + level * 70;

    return {
      id: `heap-${index}`,
      value,
      x,
      y,
      state: "default",
    };
  });
}

function arrayToEdges(array: number[]): TreeEdge[] {
  const edges: TreeEdge[] = [];
  
  for (let i = 0; i < array.length; i++) {
    const leftChildIndex = 2 * i + 1;
    const rightChildIndex = 2 * i + 2;
    
    if (leftChildIndex < array.length) {
      edges.push({
        from: `heap-${i}`,
        to: `heap-${leftChildIndex}`,
        type: "left",
        state: "default",
      });
    }
    
    if (rightChildIndex < array.length) {
      edges.push({
        from: `heap-${i}`,
        to: `heap-${rightChildIndex}`,
        type: "right",
        state: "default",
      });
    }
  }
  
  return edges;
}
