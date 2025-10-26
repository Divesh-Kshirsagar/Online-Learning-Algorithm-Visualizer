import { useEffect, useState } from "react";

/**
 * Custom hook for debouncing values
 * 
 * Delays updating the debounced value until after the specified delay
 * has passed without the value changing.
 * 
 * @param value - The value to debounce
 * @param delay - The delay in milliseconds (default: 300ms)
 * @returns The debounced value
 * 
 * @example
 * const [input, setInput] = useState("");
 * const debouncedInput = useDebounce(input, 500);
 * 
 * useEffect(() => {
 *   // This will only run 500ms after user stops typing
 *   searchAPI(debouncedInput);
 * }, [debouncedInput]);
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Set up the timeout
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Clean up the timeout if value changes before delay expires
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
