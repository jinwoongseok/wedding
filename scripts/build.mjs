import { readFile, writeFile } from 'node:fs/promises';

const base = new URL(process.env.BASE_URL);
if (base.protocol !== 'https:') throw new Error('HTTPS Pages URL required');
if (!base.pathname.endsWith('/')) base.pathname += '/';
const image = new URL('assets/photos/preview.jpg', base);
const naverKey = process.env.NAVER_MAP_KEY || '';
if (naverKey && !/^[\w-]+$/.test(naverKey)) throw new Error('Invalid Naver Maps client ID');
const source = await readFile('index.html', 'utf8');
const og = '<meta property="og:image" content="assets/photos/preview.jpg">';
if (!source.includes(og)) throw new Error('Missing preview image metadata');
const result = source.replace(og, [
  `<link rel="canonical" href="${base}">`,
  `<meta property="og:url" content="${base}">`,
  `<meta property="og:image" content="${image}">`,
].join('\n  '));
await writeFile('public/index.html', naverKey
  ? result.replace('</head>', `  <meta name="naver-map-key" content="${naverKey}">\n</head>`)
  : result);
