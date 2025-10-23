import { rm } from 'node:fs/promises';

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const remove = async () => {
  const rmPath = path.resolve(__dirname, 'files', 'fileToRemove.txt');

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
