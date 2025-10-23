import { access, rename as fsRename } from 'node:fs/promises';
import path from 'node:path';

import { ERROR_MESSAGE, SUCCESS_MESSAGE } from '../constants.js';
import { print, throwError } from '../utils.js';

const { dirname } = import.meta;

const rename = async () => {
  const oldPath = path.resolve(dirname, 'files', 'wrongFilename.txt');
  const newPath = path.resolve(dirname, 'files', 'properFilename.md');

  const newPathExists = await access(newPath).then(
    () => true,
    () => false
  );

  if (newPathExists) {
    throwError(ERROR_MESSAGE.FS_OPERATION_FAILED);
  }

  fsRename(oldPath, newPath).then(
    print(SUCCESS_MESSAGE.FILE_RENAMED),
    throwError(ERROR_MESSAGE.FS_OPERATION_FAILED)
  );
};

await rename();
