import { rm } from 'node:fs/promises';
import path from 'node:path';

import { ERROR_MESSAGE, SUCCESS_MESSAGE } from '../constants.js';
import { print, throwError } from '../utils.js';

const { dirname } = import.meta;

const remove = async () => {
  const rmPath = path.resolve(dirname, 'files', 'fileToRemove.txt');

  rm(rmPath).then(
    print(SUCCESS_MESSAGE.FILE_REMOVED),
    throwError(ERROR_MESSAGE.FS_OPERATION_FAILED)
  );
};

await remove();
