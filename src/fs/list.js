import { readdir } from 'node:fs/promises';
import path from 'node:path';

const { dirname } = import.meta;

const list = async () => {
  const readPath = path.resolve(dirname, 'files');

  readdir(readPath).then(
    (files) => {
      console.log(files);
    },
    () => {
      throw new Error('FS operation failed');
    }
  );
};

await list();
