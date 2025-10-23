import { cp } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const copy = async () => {
  const sourceDir = path.resolve(__dirname, 'files');
  const destDir = path.resolve(__dirname, 'files_copy');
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
