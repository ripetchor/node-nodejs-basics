import { access, rename as fsRename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rename = async () => {
  const oldPath = path.resolve(__dirname, 'files', 'wrongFilename.txt');
  const newPath = path.resolve(__dirname, 'files', 'properFilename.md');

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
