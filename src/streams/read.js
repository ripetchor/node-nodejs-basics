import { createReadStream } from 'node:fs';
import { EOL } from 'node:os';
import path from 'node:path';
import { stdout } from 'node:process';

const { dirname } = import.meta;

const read = async () => {
  const readPath = path.resolve(dirname, 'files', 'fileToRead.txt');

  createReadStream(readPath, { encoding: 'utf-8' }).on('data', (chunk) => {
    stdout.write(chunk + EOL);
  });
};

await read();
