// import path from 'path';
// import os from 'os';

const path = require('path');
const os = require('os');

console.log(path.dirname('/foo/bar/baz/asdf/quux'));
console.log(path.extname('index.html'));
console.log(os.hostname());
console.log(os.freemem());


const add = require('./add');
console.log(add(1, 2));
console.log(add(35,53));