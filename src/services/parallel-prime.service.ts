import { Worker } from "node:worker_threads";

export function splitRange(start: number, end: number, workerCount: number) {
    const totalNumbers = end - start + 1;
    const chunkSize = Math.ceil(totalNumbers / workerCount);

    const ranges = [];

    for (let i = 0; i < workerCount; i++) {
        const chunkStart = start + i * chunkSize;
        const chunkEnd = Math.min(chunkStart + chunkSize - 1, end);

        if (chunkStart > end) break;

        ranges.push({
            start: chunkStart,
            end: chunkEnd
        })
    }

    return ranges;
}


type PrimeResult = {
    count: number,
    executionTime: number;
}

function runWorker(start: number, end: number): Promise<PrimeResult> {
    return new Promise((resolve, reject) => {
        const worker = new Worker(new URL("../workers/prime.worker.js", import.meta.url));

        worker.once("message", (result: PrimeResult) => {
            resolve(result);
        });

        worker.once("error", reject);

        worker.postMessage({ start, end })
    })
}

export async function calculatePrimesInParallel(start: number, end: number, workerCount: number) {
    const ranges = splitRange(start, end, workerCount);

    const results = await Promise.all(ranges.map((range) => runWorker(range.start, range.end)));
    
    return {
        totalCount: results.reduce((total, result) => total + result.count, 0),
        workerResults: results
    }
}