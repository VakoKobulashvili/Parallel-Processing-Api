import { Worker } from "node:worker_threads";
import { performance } from "node:perf_hooks";
import { generatePrimeTasks } from "./services/prime-task.service.js";
import type { PrimeTaskResult } from "./types/prime.types.js";

const WORKER_COUNT = 4;
const tasks = generatePrimeTasks(1, 10_000_000, 2_500_000); // 100 tasks

let nextTaskIndex = 0; // the queue: everything from this index on is waiting
let completedTasks = 0;
let totalPrimes = 0;

const workers: Worker[] = [];
const tasksPerWorker: number[][] = [];
const startTime = performance.now();

function sendNextTask(worker: Worker) {
  const task = tasks[nextTaskIndex];

  if (!task) return; // queue is empty, this worker stays idle

  nextTaskIndex += 1;
  worker.postMessage(task);
}

async function finish() {
  console.log("Total primes:", totalPrimes);
  console.log("Total time:", `${(performance.now() - startTime).toFixed(2)} ms`);

  tasksPerWorker.forEach((taskIds, index) => {
    console.log(
      `Worker ${index + 1}: ${taskIds.length} tasks, first ids: ${taskIds.slice(0, 8).join(", ")}`
    );
  });

  await Promise.all(workers.map((worker) => worker.terminate()));
}

for (let i = 0; i < WORKER_COUNT; i++) {
  const worker = new Worker(
    new URL("./workers/prime.worker.js", import.meta.url)
  );

  workers.push(worker);
  tasksPerWorker.push([]);

  worker.on("message", async (result: PrimeTaskResult) => {
    totalPrimes += result.count;
    completedTasks += 1;
    tasksPerWorker[i]?.push(result.taskId);

    // Count finished tasks, not sent ones: others may still be working.
    if (completedTasks === tasks.length) {
      await finish();
      return;
    }

    sendNextTask(worker); // a result also means "I'm free"
  });

  worker.on("error", (error) => {
    console.error(`Worker ${i + 1} error:`, error);
    process.exit(1); // crude on purpose, lesson 3 replaces this
  });

  sendNextTask(worker);
}
