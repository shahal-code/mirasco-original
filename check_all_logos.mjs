import fs from 'fs';

function check(path) {
    if (!fs.existsSync(path)) return;
    const buffer = fs.readFileSync(path);
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    console.log(`${path}: ${width}x${height}`);
}

check('src/assets/mirasco-logo-transparent.png');
check('src/assets/mirasco-logo.png');
check('public/favicon.png');
