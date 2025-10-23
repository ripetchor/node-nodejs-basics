import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { ERROR_MESSAGE } from '../constants.js';
import { print, throwError } from '../utils.js';

const { dirname } = import.meta;

const read = async () => {
  const readPath = path.resolve(dirname, 'files', 'fileToRead.txt');

  readFile(readPath, { encoding: 'utf-8' }).then(
    print(),
    throwError(ERROR_MESSAGE.FS_OPERATION_FAILED)
  );
};

await read();
