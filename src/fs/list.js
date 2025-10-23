import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const list = async () => {
  const readPath = path.resolve(__dirname, 'files');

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
