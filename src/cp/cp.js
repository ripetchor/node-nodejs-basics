import { fork } from 'node:child_process';
import path from 'node:path';

const { dirname } = import.meta;

const spawnChildProcess = async (args) => {
  const modulePath = path.resolve(dirname, 'files', 'script.js');

  fork(modulePath, args);
};

// Put your arguments in function call to test this functionality
spawnChildProcess(['foo', 'bar', 'baz']);
