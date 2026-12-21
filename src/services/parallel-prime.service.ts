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