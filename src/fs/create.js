import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const { dirname } = import.meta;

const create = async () => {
  const filePath = path.resolve(dirname, 'files', 'fresh.txt');

  writeFile(filePath, 'I am fresh and young', { flag: 'wx' }).then(
    () => {
      console.log('File successfully created');
    },
    () => {
      throw new Error('FS operation failed');
    }
  );
};

await create();
