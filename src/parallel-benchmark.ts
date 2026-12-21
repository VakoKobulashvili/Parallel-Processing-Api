
import { calculatePrimesInParallel } from "./services/parallel-prime.service.js";
import { performance } from "node:perf_hooks";

const startTime = performance.now();

const result = await calculatePrimesInParallel(
  1,
  10_000_000,
  4
);

const totalTime = performance.now() - startTime;

console.log("Primes found:", result.totalCount);
console.log("Total execution time:", `${totalTime.toFixed(2)} ms`);
console.log("Individual workers:");

result.workerResults.forEach((worker, index) => {
  console.log(
    `Worker ${index + 1}: ${worker.count} primes, ${worker.executionTime.toFixed(2)} ms`
  );
});
