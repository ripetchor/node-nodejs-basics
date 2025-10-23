import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const create = async () => {
  const filePath = path.resolve(__dirname, 'files', 'fresh.txt');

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
