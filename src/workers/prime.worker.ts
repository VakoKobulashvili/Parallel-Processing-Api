import { parentPort } from "node:worker_threads";
import { calculatePrimes } from "../utils/prime-calculator.js";
import { performance } from "node:perf_hooks";
import type { PrimeTask, PrimeTaskResult } from "../types/prime.types.js";

if (!parentPort) {
  throw new Error("Worker must run inside a worker thread");
}

parentPort.on("message", (task: PrimeTask) => {
  const startTime = performance.now();
  const primes = calculatePrimes(task.start, task.end);
  const executionTime = performance.now() - startTime;

  const result: PrimeTaskResult = {
    taskId: task.taskId,
    count: primes.length,
    executionTime
  };

  parentPort?.postMessage(result);
});