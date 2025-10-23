export function throwError(message = 'Unknown error') {
  return function errorThrower() {
    throw new Error(message);
  };
}

export function print(message = '') {
  return function logger(value) {
    console.log(message || value);
  };
}
