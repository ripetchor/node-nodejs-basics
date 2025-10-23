import { createWriteStream } from 'node:fs';
import path from 'node:path';
import { stdin } from 'node:process';

const { dirname } = import.meta;

const write = async () => {
  const writePath = path.resolve(dirname, 'files', 'fileToWrite.txt');

  stdin.pipe(createWriteStream(writePath, { flags: 'a' }));
};

await write();
