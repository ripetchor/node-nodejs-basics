import { readdir } from 'node:fs/promises';
import path from 'node:path';

import { ERROR_MESSAGE } from '../constants.js';
import { print, throwError } from '../utils.js';

const { dirname } = import.meta;

const list = async () => {
  const readPath = path.resolve(dirname, 'files');

  readdir(readPath).then(print(), throwError(ERROR_MESSAGE.FS_OPERATION_FAILED));
};

await list();
