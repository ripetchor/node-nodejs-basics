import { createReadStream, createWriteStream } from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { createGzip } from 'node:zlib';

import { ERROR_MESSAGE, SUCCESS_MESSAGE } from '../constants.js';
import { print, throwError } from '../utils.js';

const { dirname } = import.meta;

const compress = async () => {
  const sourcePath = path.resolve(dirname, 'files', 'fileToCompress.txt');
  const destinationPath = path.resolve(dirname, 'files', 'archive.gz');

  pipeline(createReadStream(sourcePath), createGzip(), createWriteStream(destinationPath)).then(
    print(SUCCESS_MESSAGE.FILE_COMPRESSED),
    throwError(ERROR_MESSAGE.COMPRESSION_FAILED)
  );
};

await compress();
