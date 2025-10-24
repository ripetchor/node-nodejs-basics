import { createServer as createServerHttp } from 'node:http';
import { release, version } from 'node:os';
import path from 'node:path';

import './files/c.cjs';

const { dirname, filename } = import.meta;

const random = Math.random();

const unknownObject =
  random > 0.5
    ? await import(path.resolve(dirname, 'files', 'a.json'), { with: { type: 'json' } })
    : await import(path.resolve(dirname, 'files', 'b.json'), { with: { type: 'json' } });

console.log('MOD: ', unknownObject);

console.log(`Release ${release()}`);
console.log(`Version ${version()}`);
console.log(`Path segment separator is "${path.sep}"`);

console.log(`Path to current file is ${filename}`);
console.log(`Path to current directory is ${dirname}`);

const myServer = createServerHttp((_, res) => {
  res.end('Request accepted');
});

const PORT = 3000;

console.log(unknownObject);

myServer.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
  console.log('To terminate it, use Ctrl+C combination');
});

export { myServer, unknownObject };
