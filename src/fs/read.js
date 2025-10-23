import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const read = async () => {
  const readPath = path.resolve(__dirname, 'files', 'fileToRead.txt');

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
