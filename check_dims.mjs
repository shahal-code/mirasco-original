import fs from 'fs';

const buffer = fs.readFileSync('public/favicon.png');
// PNG header is at 0-8. Dimensions are at 16-24 for PNG.
const width = buffer.readUInt32BE(16);
const height = buffer.readUInt32BE(20);

console.log(`Dimensions: ${width}x${height}`);
