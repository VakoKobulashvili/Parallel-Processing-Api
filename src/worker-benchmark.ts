
import { Worker } from "node:worker_threads";
import { performance } from "node:perf_hooks";

const scheduledAt = performance.now();

setTimeout(() => {
  const actualTime = performance.now() - scheduledAt;

  console.log(`Timer executed after: ${actualTime.toFixed(2)} ms`);
}, 100);

const startTime = performance.now();

const worker = new Worker(
  new URL("./workers/prime.worker.js", import.meta.url)
);

worker.once("message", (result: {
  count: number;
  executionTime: number;
}) => {
  const totalTime = performance.now() - startTime;

  console.log("Primes found:", result.count);
  console.log(
    "Worker calculation time:",
    `${result.executionTime.toFixed(2)} ms`
  );
  console.log(
    "Total worker time:",
    `${totalTime.toFixed(2)} ms`
  );
});

worker.once("error", (error) => {
  console.error("Worker error:", error);
});

worker.postMessage({
  start: 1,
  end: 10_000_000
});
