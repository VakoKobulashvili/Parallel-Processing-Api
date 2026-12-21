import { calculatePrimes } from "./utils/prime-calculator.js";
import { performance } from "node:perf_hooks";

const scheduledAt = performance.now();

setTimeout(() => {
  const actualTime = performance.now() - scheduledAt;

  console.log(`Timer executed after: ${actualTime.toFixed(2)} ms`);
}, 100);

const start = performance.now();

const primes = calculatePrimes(1, 10_000_000);

const end = performance.now();

console.log("Primes found:", primes.length);
console.log("Calculation time:", `${(end - start).toFixed(2)} ms`);