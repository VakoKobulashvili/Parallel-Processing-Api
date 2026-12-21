
import { calculatePrimesInParallel } from "./services/parallel-prime.service.js";
import { performance } from "node:perf_hooks";
import { availableParallelism } from "node:os";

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


console.log("Available parallelism:", availableParallelism());

for (const workerCount of [1, 2, 4, 6, 8]) {
  const startTime = performance.now();

  const result = await calculatePrimesInParallel(
    1,
    10_000_000,
    workerCount
  );

  const totalTime = performance.now() - startTime;

  console.log({
    workers: workerCount,
    primes: result.totalCount,
    totalTime: `${totalTime.toFixed(2)} ms`
  });
}
