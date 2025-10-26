/**
 * Performance Monitoring Utilities
 * 
 * Tools for measuring and tracking performance metrics in the application.
 */

/**
 * Measure the execution time of a function
 * Logs a warning if execution exceeds the threshold
 * 
 * @param name - Name of the operation being measured
 * @param fn - Function to execute and measure
 * @param threshold - Warning threshold in milliseconds (default: 16ms for 60fps)
 * @returns The result of the function
 */
export function measurePerformance<T>(
  name: string,
  fn: () => T,
  threshold: number = 16
): T {
  const start = performance.now();
  const result = fn();
  const end = performance.now();
  const duration = end - start;

  if (duration > threshold) {
    console.warn(
      `⚠️ Performance Warning: "${name}" took ${duration.toFixed(2)}ms (threshold: ${threshold}ms)`
    );
  } else if (process.env.NODE_ENV === "development") {
    console.log(`✓ "${name}" completed in ${duration.toFixed(2)}ms`);
  }

  return result;
}

/**
 * Measure async function performance
 */
export async function measureAsync<T>(
  name: string,
  fn: () => Promise<T>,
  threshold: number = 100
): Promise<T> {
  const start = performance.now();
  const result = await fn();
  const end = performance.now();
  const duration = end - start;

  if (duration > threshold) {
    console.warn(
      `⚠️ Async Performance Warning: "${name}" took ${duration.toFixed(2)}ms (threshold: ${threshold}ms)`
    );
  }

  return result;
}

/**
 * Track component render performance
 * Use in useEffect to measure render time
 * 
 * @example
 * useEffect(() => {
 *   const cleanup = trackRender("MyComponent");
 *   return cleanup;
 * });
 */
export function trackRender(componentName: string): () => void {
  const renderStart = performance.now();

  return () => {
    const renderEnd = performance.now();
    const duration = renderEnd - renderStart;

    if (duration > 16) {
      // Longer than 1 frame at 60fps
      console.warn(
        `⚠️ Render Performance: ${componentName} took ${duration.toFixed(2)}ms`
      );
    }
  };
}

/**
 * Log memory usage (Chrome only)
 */
export function logMemoryUsage(label: string = "Memory"): void {
  if ("memory" in performance) {
    const memory = (performance as any).memory;
    console.log(`📊 ${label}:`, {
      used: `${(memory.usedJSHeapSize / 1048576).toFixed(2)} MB`,
      total: `${(memory.totalJSHeapSize / 1048576).toFixed(2)} MB`,
      limit: `${(memory.jsHeapSizeLimit / 1048576).toFixed(2)} MB`,
    });
  }
}

/**
 * Debounce function execution
 * Useful for resize, scroll, input handlers
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function execution
 * Ensures function is called at most once per interval
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;

  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Performance marks for measuring specific operations
 */
export class PerformanceTracker {
  private marks: Map<string, number> = new Map();

  mark(name: string): void {
    this.marks.set(name, performance.now());
  }

  measure(name: string, startMark: string): number {
    const start = this.marks.get(startMark);
    if (!start) {
      console.warn(`Start mark "${startMark}" not found`);
      return 0;
    }

    const duration = performance.now() - start;
    console.log(`📊 ${name}: ${duration.toFixed(2)}ms`);
    return duration;
  }

  clear(): void {
    this.marks.clear();
  }
}

/**
 * Global performance tracker instance
 */
export const perfTracker = new PerformanceTracker();
