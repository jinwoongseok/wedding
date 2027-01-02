// Keep the local preview files together. No server or live RSVP endpoint is needed.
import { getMusic, withMusic } from './music.mjs';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, parse } from 'node:path';
const read = path => readFileSync(path, 'utf8');
const data = path => {
  const type = { svg: 'image/svg+xml', webp: 'image/webp', ics: 'text/calendar', jpg: 'image/jpeg', mp3: 'audio/mpeg', woff: 'font/woff', woff2: 'font/woff2' }[path.split('.').pop()];
  if (!type) throw new Error('Unknown asset: ' + path);
  return 'data:' + type + ';base64,' + readFileSync(path).toString('base64');
};
const licenses = ['Poppins', 'Pretendard'].map(font => read('assets/fonts/' + font + '-OFL.txt'));
const style = '/* ' + licenses.join('\n') + ' */\n' +
  read('style.css').replace(/url\("(assets\/[^"]+)"\)/g, (_, path) => 'url("' + data(path) + '")');
const output = process.argv[2] || 'preview/wedding-preview.html';
mkdirSync(dirname(output), { recursive: true, mode: 0o700 });
const guide = parse(output).name + '-directions.html';
const mobile = parse(output).name + '-mobile.html';
const entry = encodeURIComponent(basename(output));
const inlineAssets = html => html
  .replace('  <link rel="stylesheet" href="style.css">', () => '<style>' + style + '</style>')
  .replace(/(src|href|data-photo)="(assets\/[^"]+|wedding\.ics)"/g, (_,attr,path) =>
    (path.endsWith('.ics') ? 'download="wedding.ics" ' : '') + attr + '="' + data(path) + '"');
const mainPage = read('index.html')
  .replaceAll('href="directions.html', 'href="' + encodeURIComponent(guide))
  .replace('  <script defer src="invitation.js"></script>', '')
  // The close button is already first in each dialog. File iframes block autofocus.
  .replaceAll(' autofocus>', '>')
  .replace(/ srcset="[^"]+"\s+sizes="[^"]+"/, '')
  .replace(/name="rsvp-endpoint" content="[^"]*"/, 'name="rsvp-endpoint" content=""');
const audio = getMusic();
const audioURL = audio && 'data:' + audio.type + ';base64,' + readFileSync(audio.path).toString('base64');
const html = withMusic(inlineAssets(mainPage), audioURL)
  .replace('</body>', () => '<script>' + read('invitation.js') + '</script>\n</body>');
const directions = inlineAssets(read('directions.html').replaceAll('href="index.html#', 'href="' + entry + '#'));
const frame = read('scripts/mobile.html').replaceAll('"preview.html"', '"' + entry + '"');
writeFileSync(join(dirname(output), mobile), frame, { mode: 0o600 });
writeFileSync(join(dirname(output), guide), directions, { mode: 0o600 });
writeFileSync(output, html, { mode: 0o600 });
