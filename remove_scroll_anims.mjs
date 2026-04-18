import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const srcDir = path.join(__dirname, 'src');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else if (file.endsWith('.tsx')) {
            results.push(file);
        }
    });
    return results;
}

const files = walk(srcDir);
const patternsToRemove = [
    /\s*initial=\{\{[\s\S]*?\}\}/g,
    /\s*whileInView=\{\{[\s\S]*?\}\}/g,
    /\s*viewport=\{\{[\s\S]*?\}\}/g,
    /\s*transition=\{\{[\s\S]*?\}\}/g
];

for (const file of files) {
    let content = fs.readFileSync(file, 'utf-8');
    if (!content.includes('whileInView=')) continue;

    const parts = content.split('<motion.');
    let newParts = [parts[0]];

    for (let i = 1; i < parts.length; i++) {
        let part = parts[i];
        let tagEndIdx = part.indexOf('>');
        if (tagEndIdx !== -1) {
            let tagContent = part.substring(0, tagEndIdx);
            let rest = part.substring(tagEndIdx);
            
            if (tagContent.includes('whileInView={')) {
                for (const pattern of patternsToRemove) {
                    tagContent = tagContent.replace(pattern, '');
                }
            }
            newParts.push(tagContent + rest);
        } else {
            newParts.push(part);
        }
    }

    let newContent = newParts.join('<motion.');
    if (newContent !== content) {
        fs.writeFileSync(file, newContent, 'utf-8');
        console.log('Updated ' + file);
    }
}
console.log('Done removing scroll animations!');
