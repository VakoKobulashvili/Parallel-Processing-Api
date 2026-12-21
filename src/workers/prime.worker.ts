import { parentPort } from "node:worker_threads";
import { calculatePrimes } from "../utils/prime-calculator.js";
import { performance } from "node:perf_hooks";

if (!parentPort) throw new Error("Worker must run inside a worker thread!");

parentPort.on("message", (data: { start: number; end: number }) => {
    const startTime = performance.now();

    const primes = calculatePrimes(data.start, data.end);

    const endTime = performance.now();

    const executionTime = endTime - startTime;

    parentPort?.postMessage({
        count: primes.length,
        executionTime
    })

    parentPort?.close()
})