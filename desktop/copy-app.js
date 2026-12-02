// Copies the repo's E-paper.html into desktop/app so it ships inside the exe.
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'E-paper.html');
const destDir = path.join(__dirname, 'app');
fs.mkdirSync(destDir, { recursive: true });
fs.copyFileSync(src, path.join(destDir, 'E-paper.html'));
console.log('Copied E-paper.html into desktop/app');
