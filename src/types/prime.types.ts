export type PrimeTask = {
    taskId: number;
    start: number;
    end: number;
}

export type PrimeTaskResult = {
    taskId: number;
    count: number;
    executionTime: number;
}