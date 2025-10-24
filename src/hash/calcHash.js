import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import path from 'node:path';

import { print } from '../utils.js';

const { dirname } = import.meta;

const calculateHash = async () => {
  const filePath = path.resolve(dirname, 'files', 'fileToCalculateHashFor.txt');

  const hash = createHash('sha256');

  const readStream = createReadStream(filePath);

  readStream.on('readable', () => {
    const data = readStream.read();

    if (data) {
      hash.update(data);
    } else {
      print(hash.digest('hex'))();
    }
  });
};

await calculateHash();
