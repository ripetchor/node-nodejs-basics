import { parseArgs as parseArgsUtil } from 'node:util';

const parseArgs = () => {
  const { values } = parseArgsUtil({ strict: false });

  for (const [key, value] of Object.entries(values)) {
    console.log(key + ' is ' + value);
  }
};

parseArgs();
