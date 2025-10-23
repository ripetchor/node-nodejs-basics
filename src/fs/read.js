import { readFile } from 'node:fs/promises';
import path from 'node:path';

const { dirname } = import.meta;

const read = async () => {
  const readPath = path.resolve(dirname, 'files', 'fileToRead.txt');

  readFile(readPath, { encoding: 'utf-8' }).then(
    (content) => {
      console.log(content);
    },
    () => {
      throw new Error('FS operation failed');
    }
  );
};

await read();
