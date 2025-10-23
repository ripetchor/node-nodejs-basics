import { writeFile } from 'node:fs/promises';
import path from 'node:path';

import { ERROR_MESSAGE, SUCCESS_MESSAGE } from '../constants.js';
import { print, throwError } from '../utils.js';

const { dirname } = import.meta;

const create = async () => {
  const filePath = path.resolve(dirname, 'files', 'fresh.txt');
  const data = 'I am fresh and young';
  const options = { flag: 'wx' };

  writeFile(filePath, data, options).then(
    print(SUCCESS_MESSAGE.FILE_CREATED),
    throwError(ERROR_MESSAGE.FS_OPERATION_FAILED)
  );
};

await create();
