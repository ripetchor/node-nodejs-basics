import { access, rename as fsRename } from 'node:fs/promises';
import path from 'node:path';

const { dirname } = import.meta;

const rename = async () => {
  const oldPath = path.resolve(dirname, 'files', 'wrongFilename.txt');
  const newPath = path.resolve(dirname, 'files', 'properFilename.md');

  const newPathExists = await access(newPath).then(
    () => true,
    () => false
  );

  if (newPathExists) {
    throw new Error('FS operation failed');
  }

  fsRename(oldPath, newPath).then(
    () => {
      console.log('File renamed successfully');
    },
    () => {
      throw new Error('FS operation failed');
    }
  );
};

await rename();
