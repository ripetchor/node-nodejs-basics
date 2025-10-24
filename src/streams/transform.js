import { EOL } from 'node:os';
import { stdin, stdout } from 'node:process';
import { Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const reverseTransform = new Transform({
  transform(chunk, _, callback) {
    const reversed = chunk.toString().split('').reverse().join('') + EOL;
    callback(null, reversed);
  },
});

const transform = async () => {
  await pipeline(stdin, reverseTransform, stdout);
};

await transform();
