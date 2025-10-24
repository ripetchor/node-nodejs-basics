import { availableParallelism } from 'node:os';
import path from 'node:path';
import { Worker } from 'node:worker_threads';

const { dirname } = import.meta;

const createWorker = (path, workerData) => {
  return new Promise((resolve) => {
    const worker = new Worker(path, { workerData });

    worker.once('message', (message) => {
      resolve({ status: 'resolved', data: message });
    });

    worker.once('error', () => {
      resolve({ status: 'error', data: null });
    });
  });
};

const performCalculations = async () => {
  const workerPath = path.resolve(dirname, 'worker.js');

  const startValue = 10;

  const workers = Array.from({ length: availableParallelism() }, (_, idx) =>
    createWorker(workerPath, { n: startValue + idx })
  );

  const workersResults = await Promise.all(workers);

  console.log(workersResults);
};

await performCalculations();
