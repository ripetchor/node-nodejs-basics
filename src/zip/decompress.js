import { createReadStream, createWriteStream } from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { createGunzip } from 'node:zlib';

import { ERROR_MESSAGE, SUCCESS_MESSAGE } from '../constants.js';
import { print, throwError } from '../utils.js';

const { dirname } = import.meta;

const decompress = async () => {
  const sourcePath = path.resolve(dirname, 'files', 'archive.gz');
  const destinationPath = path.resolve(dirname, 'files', 'fileToCompress.txt');

  pipeline(createReadStream(sourcePath), createGunzip(), createWriteStream(destinationPath)).then(
    print(SUCCESS_MESSAGE.FILE_DECOMPRESSED),
    throwError(ERROR_MESSAGE.DECOMPRESSION_FAILED)
  );
};

await decompress();
