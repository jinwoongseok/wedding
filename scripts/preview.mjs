// Run from the invitation directory. Online RSVP is disabled for this standalone preview.
import { readFileSync, writeFileSync } from 'node:fs';
const read = path => readFileSync(path, 'utf8');
const data = path => {
  const type = { svg: 'image/svg+xml', webp: 'image/webp', ics: 'text/calendar', jpg: 'image/jpeg', mp3: 'audio/mpeg' }[path.split('.').pop()];
  if (!type) throw new Error('Unknown asset: ' + path);
  return 'data:' + type + ';base64,' + readFileSync(path).toString('base64');
};
const style = read('style.css').replace(/url\("(assets\/[^"]+)"\)/g, (_, path) => 'url("' + data(path) + '")');
const html = read('index.html')
  .replace(/  <link rel="stylesheet" media="print".*\n/, '')
  .replace('  <link rel="stylesheet" href="style.css">', () => '<style>' + style + '</style>')
  .replace('  <script defer src="invitation.js"></script>', '')
  .replace(/ srcset="[^"]+"\s+sizes="[^"]+"/, '')
  .replace(/name="rsvp-endpoint" content="[^"]*"/, 'name="rsvp-endpoint" content=""')
  .replace('src="assets/photos/cover-small.webp"', 'src="assets/photos/cover.webp"')
  .replace(/(src|href)="(assets\/[^"]+|wedding.ics)"/g, (_,attr,path) =>
    (path.endsWith('.ics') ? 'download="wedding.ics" ' : '') + attr + '="' + data(path) + '"')
  .replace('</body>', () => '<script>' + read('invitation.js') + '</script>\n</body>');
writeFileSync(process.argv[2] || 'wedding-preview.html', html, { mode: 0o600 });
