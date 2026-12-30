import { Worker } from "node:worker_threads";
import type { PrimeTask, PrimeTaskResult } from "./types/prime.types.js";

const worker = new Worker(
  new URL("./workers/prime.worker.js", import.meta.url)
);

const tasks: PrimeTask[] = [
  { taskId: 0, start: 1, end: 25 },
  { taskId: 1, start: 26, end: 50 }
];

let nextTaskIndex = 0;

function sendNextTask() {
  const task = tasks[nextTaskIndex];

  if (!task) {
    return;
  }

  console.log("Sending task:", task);
  worker.postMessage(task);
}

worker.on("message", async (result: PrimeTaskResult) => {
  console.log("Received result:", result);

  nextTaskIndex += 1;

  if (nextTaskIndex < tasks.length) {
    sendNextTask();
    return;
  }

  await worker.terminate();
  console.log("Worker terminated after both tasks");
});

worker.on("error", (error) => {
  console.error("Worker error:", error);
});

sendNextTask();