import { rm } from 'node:fs/promises';
import path from 'node:path';

const { dirname } = import.meta;

const remove = async () => {
  const rmPath = path.resolve(dirname, 'files', 'fileToRemove.txt');

  rm(rmPath).then(
    () => {
      console.log('File removed successfully');
    },
    () => {
      throw new Error('FS operation failed');
    }
  );
};

await remove();
