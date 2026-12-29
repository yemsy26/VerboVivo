import { createHash } from 'node:crypto';
import { copyFileSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

// Capacitor sigue usando dist. Solo preparar los archivos del sitio web.
const dir = 'dist-web';
const read = name => readFileSync(join(dir, name), 'utf8');
const write = (name, data) => writeFileSync(join(dir, name), data);
const manifest = JSON.parse(read('manifest.json'));
manifest.theme_color = manifest.background_color = '#f7f9fc';
manifest.icons = [192, 512].map(size => ({
  src: `/icon-${size}.png`, sizes: `${size}x${size}`, type: 'image/png'
}));
write('manifest.json', JSON.stringify(manifest, null, 2));
for (const file of ['icon-180.png', 'icon-192.png', 'icon-512.png', 'install.js']) {
  copyFileSync(join('web', file), join(dir, file));
}
const html = read('index.html')
  .replace('href="/icon-192.svg"', 'sizes="180x180" href="/icon-180.png"')
  .replace(', maximum-scale=1.0, user-scalable=no', '')
  .replace('</body>', '<script src="/install.js" defer></script></body>');
if (!html.includes('/icon-180.png') || !html.includes('/install.js')) {
  throw new Error('Verificar los enlaces de la PWA en index.html');
}
write('index.html', html);

const files = readdirSync(dir, {recursive: true, withFileTypes: true})
  .filter(entry => entry.isFile())
  .map(entry => '/' + relative(dir, join(entry.parentPath, entry.name)).split(sep).join('/'))
  .filter(url => url !== '/sw.js' && !url.endsWith('.map'))
  .sort();
for (const required of ['/index.html', '/sql-wasm.wasm', '/wllama/wllama.wasm', ...html.match(/\/assets\/[\w.-]+/g) ?? []]) {
  if (!files.includes(required)) throw new Error('Falta ' + required);
}
const worker = readFileSync('web/sw.js', 'utf8');
const hash = createHash('sha256').update(worker);
for (const file of files) hash.update(file).update(readFileSync(join(dir, file)));
const version = 'verbovivo-web-' + hash.digest('hex').slice(0, 16);
write('sw.js', `const VERSION = '${version}';\nconst FILES = ${JSON.stringify(files)};\n` + worker);
