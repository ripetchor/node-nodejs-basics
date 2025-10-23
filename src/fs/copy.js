import { cp } from 'node:fs/promises';
import path from 'node:path';

const { dirname } = import.meta;

const copy = async () => {
  const sourceDir = path.resolve(dirname, 'files');
  const destDir = path.resolve(dirname, 'files_copy');
  const options = { recursive: true, force: false, errorOnExist: true };

  cp(sourceDir, destDir, options).then(
    () => {
      console.log('Directory copied successfully');
    },
    () => {
      throw new Error('FS operation failed');
    }
  );
};

await copy();
