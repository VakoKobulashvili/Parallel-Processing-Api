import type { PrimeTask } from "../types/prime.types.js";

export function generatePrimeTasks(
  start: number,
  end: number,
  chunkSize: number
): PrimeTask[] {
  const tasks: PrimeTask[] = [];
  let taskId = 0;

  for (let current = start; current <= end; current += chunkSize) {
    tasks.push({
      taskId: taskId++,
      start: current,
      end: Math.min(current + chunkSize - 1, end)
    });
  }

  return tasks;
}