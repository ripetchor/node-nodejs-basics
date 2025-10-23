import { cp } from 'node:fs/promises';
import path from 'node:path';

import { ERROR_MESSAGE, SUCCESS_MESSAGE } from '../constants.js';
import { print, throwError } from '../utils.js';

const { dirname } = import.meta;

const copy = async () => {
  const source = path.resolve(dirname, 'files');
  const destination = path.resolve(dirname, 'files_copy');
  const options = { recursive: true, force: false, errorOnExist: true };

  cp(source, destination, options).then(
    print(SUCCESS_MESSAGE.DIRECTORY_COPIED),
    throwError(ERROR_MESSAGE.FS_OPERATION_FAILED)
  );
};

await copy();
