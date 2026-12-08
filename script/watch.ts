import { watch } from 'node:fs';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import postcssImport from 'postcss-import';
import postcss from 'postcss';
import layout from './layout.ts';

const docsRoot = resolve('docs');
const port = 8080;

const contentTypes = {
    '.css': 'text/css; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
};

await layout();
const mainFile = await readFile('source/main.css', 'utf8');
const bundle = await postcss()
    .use(postcssImport({ path: ['./source'] }))
    .process(`${mainFile}`, { from: 'source/main.css', to: 'docs/x-style.css' });

await writeFile('docs/x-style.css', bundle.content);
console.log('initial built');

createServer(async (request, response) => {
    try {
        const pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
        const requestedPath = resolve(docsRoot, `.${pathname}`);

        if (requestedPath !== docsRoot && !requestedPath.startsWith(`${docsRoot}${sep}`)) {
            response.writeHead(403).end('Forbidden');
            return;
        }

        const filePath = pathname.endsWith('/') ? resolve(requestedPath, 'index.html') : requestedPath;
        const fileInfo = await stat(filePath);
        if (!fileInfo.isFile()) {
            response.writeHead(404).end('Not Found');
            return;
        }

        response.writeHead(200, { 'content-type': contentTypes[extname(filePath)] ?? 'application/octet-stream' });
        response.end(await readFile(filePath));
    } catch {
        response.writeHead(404).end('Not Found');
    }
}).listen(port, () => console.log(`docs available at http://localhost:${port}`));

let layoutTimer;
watch('script/layout.ts', () => {
    clearTimeout(layoutTimer);
    layoutTimer = setTimeout(async () => {
        await layout();
        console.log('layout built');
    }, 100);
});

let sourceTimer;
watch('source', { recursive: true }, async (...args) => {
    clearTimeout(sourceTimer);
    sourceTimer = setTimeout(async () => {
        const mainFile = await readFile('source/main.css', 'utf8');

        const bundle = await postcss()
            .use(postcssImport({ path: ['./source'] }))
            .process(`${mainFile}`, { from: 'source/main.css', to: 'docs/x-style.css' });

        await writeFile('docs/x-style.css', bundle.content);
        console.log('source built');
    }, 100);
});
