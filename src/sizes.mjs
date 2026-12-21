import { readFileSync } from 'node:fs';

// Both the static pages and the interactive gallery use the same image sizes.
const source = readFileSync('dist/media.js', 'utf8');
export const sizes = JSON.parse(source.slice(source.indexOf('{'), source.lastIndexOf('}')+1));
