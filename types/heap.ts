export interface HeapArrayElement {
  value: number;
  index: number;
  state: "default" | "comparing" | "visiting" | "visited" | "inserting" | "deleting" | "found";
}
